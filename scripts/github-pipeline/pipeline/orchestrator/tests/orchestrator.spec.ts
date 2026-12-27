import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { loadConfig } from '../../../config';
import type { AppConfig } from '../../../config/lib/types';
import type {
  Logger,
  ReportEntry,
} from '../../../../reddit-pipeline/shared/lib/types';
import type {
  CreateStageResult,
} from '../../../../reddit-pipeline/pipeline/stages/create';
import type {
  UpdateStageResult,
} from '../../../../reddit-pipeline/pipeline/stages/update';
import { emptyPricingTable } from '../../../../reddit-pipeline/shared/lib/pricing';
import { emptyReviewLedger, mergeReviewPosts, saveReviewLedger } from '../../review';
import {
  runPipeline,
  type OrchestratorDependencies,
} from '../index';

/** Fixed reference time used to keep the run deterministic. */
const NOW = new Date('2026-01-01T12:00:00.000Z');

/** Build a resolved configuration with sensible defaults plus overrides. */
function makeConfig(overrides: Partial<AppConfig['github']> = {}): AppConfig {
  const base = loadConfig({});
  return {
    ...base,
    github: {
      ...base.github,
      ...overrides,
    },
  };
}

/** A logger that discards its output. */
function silentLogger(): Logger {
  const logger: Logger = {
    debug: (): void => undefined,
    info: (): void => undefined,
    warn: (): void => undefined,
    error: (): void => undefined,
    child: (): Logger => logger,
  };
  return logger;
}

/** Build a synthetic report entry with sensible defaults plus overrides. */
function makeEntry(overrides: Partial<ReportEntry> = {}): ReportEntry {
  return {
    id: 'owner/repo',
    title: 'my-app',
    author: 'owner',
    created_utc: 1700000000,
    permalink: 'https://github.com/owner/repo',
    selftext: 'Dual screen app for the AYN Thor',
    external_url: 'https://github.com/owner/repo',
    flair: '',
    images: [],
    ...overrides,
  };
}

/** Build a create result for the given slug. */
function makeCreateResult(slug: string): CreateStageResult {
  return { slug, markdown: '---\n---\n', media: [], written: true };
}

/** Build injected stages that never touch the network. */
function makeDeps(
  entries: readonly ReportEntry[],
  relevantIds: readonly string[],
): OrchestratorDependencies {
  return {
    fetchStage: () =>
      Promise.resolve({
        window: { after: 0, before: 0 },
        fetched: entries.length,
        entries: [...entries],
        dropped: [],
        errors: [],
      }),
    filterStage: (input) =>
      Promise.resolve({
        relevant: input.filter((entry) => relevantIds.includes(entry.id)),
        skipped: input
          .filter((entry) => !relevantIds.includes(entry.id))
          .map((entry) => ({ entry, reason: 'not relevant' })),
      }),
    matchStage: (input) =>
      Promise.resolve({
        decisions: input.map((entry) => ({
          entry,
          decision: { action: 'CREATE', slug: entry.id },
        })),
      }),
    createStage: (entry) => Promise.resolve(makeCreateResult(entry.id)),
    updateStage: (_entry, slug) =>
      Promise.resolve({
        slug,
        markdown: 'md',
        media: [],
        written: true,
        changed: [],
      } satisfies UpdateStageResult),
  };
}

describe('runPipeline', () => {
  let dir: string | null = null;

  afterEach(async () => {
    if (dir !== null) {
      await rm(dir, { recursive: true, force: true });
      dir = null;
    }
  });

  beforeEach(() => {
    dir = null;
  });

  it('records the relevant projects in the review ledger in review mode', async () => {
    dir = await mkdtemp(join(tmpdir(), 'github-orchestrator-review-'));
    const reviewPath = join(dir, 'review.json');
    const reviewMarkdownPath = join(dir, 'review.md');
    const entries = [makeEntry({ id: 'a/one' }), makeEntry({ id: 'b/two' })];

    const result = await runPipeline({
      config: makeConfig({ mode: 'review' }),
      now: NOW,
      logger: silentLogger(),
      pricing: emptyPricingTable(),
      writeReport: false,
      reviewPath,
      reviewMarkdownPath,
      deps: makeDeps(entries, ['a/one']),
    });

    expect(result.report.counts).toEqual({
      total: 2,
      created: 0,
      updated: 0,
      skipped: 1,
      relevant: 1,
      errors: 0,
    });

    const parsed: unknown = JSON.parse(await readFile(reviewPath, 'utf8'));
    expect(parsed).toMatchObject({
      posts: [{ id: 'a/one', status: 'pending' }],
    });

    const markdown = await readFile(reviewMarkdownPath, 'utf8');
    expect(markdown).toContain('# GitHub pipeline review');
    expect(markdown).toContain('/approved a/one');
  });

  it('runs match and create in full mode', async () => {
    const entries = [makeEntry({ id: 'a/one' })];

    const result = await runPipeline({
      config: makeConfig({ mode: 'full' }),
      now: NOW,
      logger: silentLogger(),
      pricing: emptyPricingTable(),
      writeReport: false,
      deps: makeDeps(entries, ['a/one']),
    });

    expect(result.report.counts).toEqual({
      total: 1,
      created: 1,
      updated: 0,
      skipped: 0,
      relevant: 0,
      errors: 0,
    });
    expect(result.report.posts[0]?.action).toBe('created');
    expect(result.report.posts[0]?.reason).toBe('match: CREATE a/one');
  });

  it('approves the listed references and marks the ledger', async () => {
    dir = await mkdtemp(join(tmpdir(), 'github-orchestrator-approve-'));
    const reviewPath = join(dir, 'review.json');
    const reviewMarkdownPath = join(dir, 'review.md');
    const entries = [makeEntry({ id: 'a/one' })];
    const deps = makeDeps(entries, []);

    const result = await runPipeline({
      config: makeConfig({ mode: 'approve' }),
      now: NOW,
      logger: silentLogger(),
      pricing: emptyPricingTable(),
      writeReport: false,
      reviewPath,
      reviewMarkdownPath,
      approveRepoRefs: [{ owner: 'a', repo: 'one' }],
      deps,
    });

    expect(result.report.counts.created).toBe(1);

    const parsed: unknown = JSON.parse(await readFile(reviewPath, 'utf8'));
    expect(parsed).toMatchObject({
      posts: [{ id: 'a/one', status: 'approved', slug: 'a/one' }],
    });
  });

  it('records a failed reference in the ledger without aborting the run', async () => {
    dir = await mkdtemp(join(tmpdir(), 'github-orchestrator-approve-fail-'));
    const reviewPath = join(dir, 'review.json');
    const reviewMarkdownPath = join(dir, 'review.md');
    const deps = makeDeps([], []);

    // Pre-seed the ledger with the pending candidate, as a previous review
    // run would have done.
    await saveReviewLedger(
      mergeReviewPosts(
        emptyReviewLedger(),
        [
          {
            id: 'missing/repo',
            title: 'missing/repo',
            permalink: 'https://github.com/missing/repo',
            createdUtc: 0,
          },
        ],
        { now: () => NOW },
      ),
      { path: reviewPath, markdownPath: reviewMarkdownPath },
    );

    const result = await runPipeline({
      config: makeConfig({ mode: 'approve' }),
      now: NOW,
      logger: silentLogger(),
      pricing: emptyPricingTable(),
      writeReport: false,
      reviewPath,
      reviewMarkdownPath,
      approveRepoRefs: [{ owner: 'missing', repo: 'repo' }],
      deps: {
        ...deps,
        fetchStage: () =>
          Promise.resolve({
            window: { after: 0, before: 0 },
            fetched: 0,
            entries: [],
            dropped: [],
            errors: [{ id: 'missing/repo', message: 'repository not found' }],
          }),
      },
    });

    expect(result.report.counts.errors).toBe(1);

    const parsed: unknown = JSON.parse(await readFile(reviewPath, 'utf8'));
    expect(parsed).toMatchObject({
      posts: [
        {
          id: 'missing/repo',
          status: 'pending',
          error: 'repository not found',
        },
      ],
    });
  });

  it('keeps only the latest project per duplicate slug', async () => {
    const entries = [
      makeEntry({ id: 'a/old', created_utc: 1 }),
      makeEntry({ id: 'a/new', created_utc: 2 }),
    ];
    const deps = makeDeps(entries, ['a/old', 'a/new']);

    const result = await runPipeline({
      config: makeConfig({ mode: 'full' }),
      now: NOW,
      logger: silentLogger(),
      pricing: emptyPricingTable(),
      writeReport: false,
      deps: {
        ...deps,
        matchStage: (input) =>
          Promise.resolve({
            decisions: input.map((entry) => ({
              entry,
              decision: { action: 'CREATE', slug: 'same-slug' },
            })),
          }),
      },
    });

    expect(result.report.counts.created).toBe(1);
    expect(result.report.counts.skipped).toBe(1);
    expect(result.report.posts.map((post) => post.action)).toEqual([
      'skipped',
      'created',
    ]);
  });

  it('writes the run report to the given path', async () => {
    dir = await mkdtemp(join(tmpdir(), 'github-orchestrator-report-'));
    const reportPath = join(dir, 'report.json');
    const entries = [makeEntry({ id: 'a/one' })];

    const result = await runPipeline({
      config: makeConfig({ mode: 'review' }),
      now: NOW,
      logger: silentLogger(),
      pricing: emptyPricingTable(),
      reportPath,
      reviewPath: join(dir, 'review.json'),
      reviewMarkdownPath: join(dir, 'review.md'),
      deps: makeDeps(entries, ['a/one']),
    });

    expect(result.reportPath).toBe(reportPath);
    const raw = await readFile(reportPath, 'utf8');
    expect(raw).toContain('"relevant": 1');
  });
});
