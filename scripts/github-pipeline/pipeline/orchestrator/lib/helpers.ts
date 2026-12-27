import { loadConfig } from '../../../config';
import {
  GITHUB_REPORT_FILE,
} from '../../../shared/lib/constants';
import type {
  AgentBackendConfig,
  AgentModelsConfig,
  AppConfig,
} from '../../../config/lib/types';
import {
  createJevAdapter,
  type DecisionBackend,
  type DecisionPort,
} from '../../../../reddit-pipeline/engines/decision';
import type { AgentName } from '../../../../reddit-pipeline/engines/model';
import {
  createProvider,
} from '../../../../reddit-pipeline/engines/generation/lib/helpers';
import { createLogger } from '../../../../reddit-pipeline/shared/lib/logger';
import {
  estimateCost,
  loadPricing,
  type PricingTable,
} from '../../../../reddit-pipeline/shared/lib/pricing';
import type {
  Logger,
  ModelUsage,
  ReportEntry,
} from '../../../../reddit-pipeline/shared/lib/types';
import {
  createUsageTracker,
  emptyUsage,
  mergeUsage,
} from '../../../../reddit-pipeline/shared/lib/usage';
import {
  createReportBuilder,
  markdownPathFor,
  writeReport,
  writeReportMarkdown,
  type AgentUsage,
  type PostAction,
  type PostReportEntry,
  type ReportBuilder,
  type RunUsage,
} from '../../../../reddit-pipeline/pipeline/report';
import {
  collectUnknownTags,
  updateTagVocabulary,
} from '../../../../reddit-pipeline/pipeline/vocabulary';
import {
  runCreateStage,
  type CreateStageOptions,
  type CreateStageResult,
} from '../../../../reddit-pipeline/pipeline/stages/create';
import {
  runMatchStage,
  type MatchedPost,
  type MatchStageOptions,
  type MatchStageResult,
} from '../../../../reddit-pipeline/pipeline/stages/match';
import {
  runUpdateStage,
  type UpdateStageOptions,
  type UpdateStageResult,
} from '../../../../reddit-pipeline/pipeline/stages/update';
import {
  loadReviewLedger,
  markReviewApproved,
  markReviewFailed,
  mergeReviewPosts,
  saveReviewLedger,
  type ReviewCandidate,
} from '../../review';
import { runFetchStage, type FetchStageOptions } from '../../stages/fetch';
import { runFilterStage } from '../../stages/filter';
import {
  AGENT_ORDER,
  type OrchestratorOptions,
  type OrchestratorResult,
  type OrchestratorStageOptions,
} from './types';

/** Human-readable message of an unknown error. */
function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/** Resolve the configured model of an agent (type-safe lookup). */
function modelForAgent(
  models: AgentModelsConfig,
  agent: string,
): string | undefined {
  switch (agent) {
    case 'filter':
      return models.filter;
    case 'match':
      return models.match;
    case 'create':
      return models.create;
    case 'update':
      return models.update;
    case 'category':
      return models.category;
    default:
      return undefined;
  }
}

/** Resolve the decision backend of an agent (only the decision agents have one). */
function backendForAgent(
  backends: AgentBackendConfig,
  agent: AgentName,
): DecisionBackend | undefined {
  switch (agent) {
    case 'filter':
      return backends.filter;
    case 'match':
      return backends.match;
    case 'category':
      return backends.category;
    case 'create':
    case 'update':
      return undefined;
  }
}

/** Build a per-project report entry, omitting the optional fields when absent. */
function projectEntry(
  entry: ReportEntry,
  action: PostAction,
  reason: string,
  extra: { slug?: string; error?: string } = {},
): PostReportEntry {
  return {
    id: entry.id,
    permalink: entry.permalink,
    title: entry.title,
    action,
    reason,
    ...(extra.slug !== undefined ? { slug: extra.slug } : {}),
    ...(extra.error !== undefined ? { error: extra.error } : {}),
  };
}

/** Normalize report entries into review-ledger candidates. */
function toReviewCandidates(
  entries: readonly ReportEntry[],
): ReviewCandidate[] {
  return entries.map((entry) => ({
    id: entry.id,
    title: entry.title,
    permalink: entry.permalink,
    createdUtc: entry.created_utc,
  }));
}

/** Outcome of processing a single project, used to update the review ledger. */
interface ProcessedOutcome {
  /** Repository reference (`owner/repo`). */
  id: string;

  /** What the pipeline did with the project. */
  action: PostAction;

  /** Page slug (present for created/updated projects). */
  slug?: string;

  /** Error message (present for failed/skipped projects). */
  error?: string;

  /** Normalized tags of the written page (present for created/updated projects). */
  tags?: string[];
}

/** Dependencies of {@link processRelevantProjects}. */
interface ProcessRelevantOptions {
  /** Projects to process. */
  entries: readonly ReportEntry[];

  /** Resolved configuration. */
  cfg: AppConfig;

  /** Structured logger. */
  logger: Logger;

  /** Whether the run is a dry run. */
  dryRun: boolean;

  /** Per-stage option overrides. */
  stages: OrchestratorStageOptions;

  /** Report builder receiving the per-project entries. */
  builder: ReportBuilder;

  /** Match stage implementation. */
  matchStage: (
    entries: readonly ReportEntry[],
    options: MatchStageOptions,
  ) => Promise<MatchStageResult>;

  /** Create stage implementation. */
  createStage: (
    entry: ReportEntry,
    options: CreateStageOptions,
  ) => Promise<CreateStageResult>;

  /** Update stage implementation. */
  updateStage: (
    entry: ReportEntry,
    slug: string,
    options: UpdateStageOptions,
  ) => Promise<UpdateStageResult>;

  /** Record a model call for the usage report. */
  onUsage: (agent: AgentName, usage: ModelUsage) => void;
}

/**
 * Process the relevant projects: `match → category → create/update`, recording
 * the outcome of every project in the report. Returns the per-project outcomes
 * so the caller can update the review ledger in approve mode.
 *
 * A failure on a single project is isolated and does not abort the run;
 * projects that resolve to the same slug keep only the latest one per run.
 */
async function processRelevantProjects(
  options: ProcessRelevantOptions,
): Promise<ProcessedOutcome[]> {
  const {
    entries,
    cfg,
    logger,
    dryRun,
    stages,
    builder,
    matchStage,
    createStage,
    updateStage,
    onUsage,
  } = options;
  const outcomes: ProcessedOutcome[] = [];

  logger.info('stage process: processing relevant projects', {
    count: entries.length,
  });

  const provider = createProvider({});
  const matchModel = provider(cfg.models.match);
  const createModel = provider(cfg.models.create);
  const categoryModel = provider(cfg.models.category);
  const updateModel = provider(cfg.models.update);

  // Phase 1: match every project. The match stage is per-project so a failure
  // on one project is isolated and does not abort the run.
  const matchedEntries: MatchedPost[] = [];
  for (const [index, entry] of entries.entries()) {
    logger.info('project: matching', {
      index: index + 1,
      total: entries.length,
      id: entry.id,
      title: entry.title,
    });
    try {
      const matchResult = await matchStage([entry], {
        backend: cfg.backends.match,
        threshold: cfg.thresholds.match,
        logger,
        ...stages.match,
        matchOptions: {
          ...stages.match?.matchOptions,
          model: matchModel,
          onUsage: (reported): void => {
            onUsage('match', reported);
          },
        },
      });
      const matched = matchResult.decisions[0];
      if (matched === undefined) {
        throw new Error('match stage returned no decision');
      }
      matchedEntries.push(matched);
    } catch (error) {
      const message = errorMessage(error);
      logger.error('project matching failed', { id: entry.id, error: message });
      builder.add(
        projectEntry(entry, 'error', 'processing failed', { error: message }),
      );
      outcomes.push({ id: entry.id, action: 'error', error: message });
    }
  }

  // Phase 2: several projects of a single run can resolve to the same page
  // slug (e.g. a repository and its fork). Keep only the latest project per
  // slug and skip the rest, so a page is never created/updated twice within
  // one run.
  const latestBySlug = new Map<string, MatchedPost>();
  for (const matched of matchedEntries) {
    const current = latestBySlug.get(matched.decision.slug);
    if (
      current === undefined ||
      matched.entry.created_utc > current.entry.created_utc
    ) {
      latestBySlug.set(matched.decision.slug, matched);
    }
  }
  const kept = new Set<MatchedPost>(latestBySlug.values());

  // Phase 3: create/update the kept projects and skip the duplicate slugs.
  for (const matched of matchedEntries) {
    const { entry, decision } = matched;
    if (!kept.has(matched)) {
      const keeper = latestBySlug.get(decision.slug);
      logger.info('project: skipped duplicate slug', {
        id: entry.id,
        slug: decision.slug,
        keptId: keeper?.entry.id,
      });
      builder.add(
        projectEntry(
          entry,
          'skipped',
          `duplicate slug: ${decision.slug} (kept latest project ${keeper?.entry.id ?? ''})`,
        ),
      );
      outcomes.push({
        id: entry.id,
        action: 'skipped',
        error: `duplicate slug: ${decision.slug}`,
      });
      continue;
    }

    const matchReason = `match: ${decision.action} ${decision.slug}`;
    logger.info('stage match: decided', {
      id: entry.id,
      action: decision.action,
      slug: decision.slug,
    });

    try {
      if (decision.action === 'CREATE') {
        const created = await createStage(entry, {
          ...stages.create,
          dryRun,
          createOptions: {
            ...stages.create?.createOptions,
            model: createModel,
            onUsage: (reported): void => {
              onUsage('create', reported);
            },
            logger,
          },
          categoryOptions: {
            backend: cfg.backends.category,
            threshold: cfg.thresholds.category,
            ...stages.create?.categoryOptions,
            model: categoryModel,
            onUsage: (reported): void => {
              onUsage('category', reported);
            },
          },
          onWrite: (info): void => {
            logger.info('stage create: writing page', { path: info.path });
          },
          onMedia: (info): void => {
            logger.info('stage create: downloading media', info);
          },
          onMediaError: (info): void => {
            logger.warn('stage create: media download failed', info);
          },
        });
        logger.info('stage create: done', {
          slug: created.slug,
          written: created.written,
        });
        builder.add(
          projectEntry(entry, 'created', matchReason, { slug: created.slug }),
        );
        outcomes.push({
          id: entry.id,
          action: 'created',
          slug: created.slug,
          ...(created.tags !== undefined ? { tags: created.tags } : {}),
        });
      } else {
        const updated = await updateStage(entry, decision.slug, {
          ...stages.update,
          dryRun,
          updateOptions: {
            ...stages.update?.updateOptions,
            model: updateModel,
            onUsage: (reported): void => {
              onUsage('update', reported);
            },
            logger,
          },
          onWrite: (info): void => {
            logger.info('stage update: writing page', {
              slug: decision.slug,
              path: info.path,
            });
          },
          onMedia: (info): void => {
            logger.info('stage update: downloading media', info);
          },
          onMediaError: (info): void => {
            logger.warn('stage update: media download failed', info);
          },
        });
        logger.info('stage update: done', {
          slug: updated.slug,
          written: updated.written,
        });
        builder.add(
          projectEntry(entry, 'updated', matchReason, { slug: updated.slug }),
        );
        outcomes.push({
          id: entry.id,
          action: 'updated',
          slug: updated.slug,
          ...(updated.tags !== undefined ? { tags: updated.tags } : {}),
        });
      }
    } catch (error) {
      const message = errorMessage(error);
      logger.error('project processing failed', {
        id: entry.id,
        error: message,
      });
      builder.add(
        projectEntry(entry, 'error', 'processing failed', { error: message }),
      );
      outcomes.push({ id: entry.id, action: 'error', error: message });
    }
  }

  return outcomes;
}

/** Build the Jev decision port from the resolved configuration. */
function createDecisionPortFromConfig(
  cfg: AppConfig,
  logger: Logger,
): DecisionPort {
  return createJevAdapter({
    baseUrl: cfg.decisions.baseUrl,
    model: cfg.decisions.model,
    logger,
  });
}

/**
 * Run the pipeline according to `config.github.mode`:
 *
 * - `review` — `discover → filter`, record the relevant projects into the
 *   review ledger and stop (no `match`/`create`/`update`);
 * - `full` — the full `discover → filter → match → create/update` cycle;
 * - `approve` — fetch the listed repository references (no filter), run
 *   `match → category → create/update` and mark the ledger.
 *
 * Then build and write the run report. A failure while processing a single
 * project is recorded in the report and does not abort the run; only a fatal
 * error (e.g. an invalid configuration) throws.
 */
export async function runPipeline(
  options: OrchestratorOptions = {},
): Promise<OrchestratorResult> {
  const startedAtMs = Date.now();
  const cfg = options.config ?? loadConfig();
  const mode = cfg.github.mode;
  const logger = options.logger ?? createLogger();
  const fixedNow = options.now;
  const clock = (): Date => fixedNow ?? new Date();
  const windowNow = fixedNow ?? new Date();
  const dryRun = cfg.github.dryRun;

  const deps = options.deps ?? {};
  const stages = options.stages ?? {};

  const pricing: PricingTable =
    options.pricing ?? (await loadPricing({ logger }));
  const tracker = createUsageTracker({
    costOf: (agent, usage): number => {
      const model = modelForAgent(cfg.models, agent);
      return model === undefined ? 0 : estimateCost(pricing.get(model), usage);
    },
  });
  const usage = (): RunUsage => {
    const totals = tracker.totals();
    const byAgent: AgentUsage[] = [];
    let total = emptyUsage();
    for (const agent of AGENT_ORDER) {
      const agentTotals = totals[agent];
      if (agentTotals === undefined) {
        continue;
      }
      const backend = backendForAgent(cfg.backends, agent);
      // The Jev backend answers with the System One model, not the OpenRouter
      // model configured for the LLM backend, so report the model actually used.
      const model =
        backend === 'jev'
          ? cfg.decisions.model
          : modelForAgent(cfg.models, agent) ?? '';
      byAgent.push({
        agent,
        model,
        ...(backend !== undefined ? { backend } : {}),
        ...agentTotals,
      });
      total = mergeUsage(total, agentTotals);
    }
    return { byAgent, total };
  };

  const fetchStage = deps.fetchStage ?? runFetchStage;
  const filterStage = deps.filterStage ?? runFilterStage;
  const matchStage = deps.matchStage ?? runMatchStage;
  const createStage = deps.createStage ?? runCreateStage;
  const updateStage = deps.updateStage ?? runUpdateStage;

  const builder = createReportBuilder({ dryRun, now: clock, usage });

  logger.info('pipeline started', {
    source: 'github',
    lookbackHours: cfg.github.lookbackHours,
    queries: cfg.github.queries.length,
    maxProjects: cfg.github.maxProjects,
    dryRun,
    mode,
  });

  const approve = mode === 'approve';
  const reviewPath = options.reviewPath;
  const reviewMarkdownPath = options.reviewMarkdownPath;
  const fetchOptions: FetchStageOptions = {
    lookbackHours: cfg.github.lookbackHours,
    maxProjects: cfg.github.maxProjects,
    minStars: cfg.github.minStars,
    queries: cfg.github.queries,
    now: windowNow,
    ...stages.fetch,
  };
  if (approve) {
    // Approve mode fetches only the approved repository references; the
    // human already decided these projects are relevant.
    fetchOptions.repoRefs = options.approveRepoRefs ?? [];
  }

  logger.info('stage fetch: discovering repositories on github', {
    mode,
    ...(approve ? { refs: fetchOptions.repoRefs?.length ?? 0 } : {}),
  });
  const fetchResult = await fetchStage(fetchOptions);
  logger.info('stage fetch: done', {
    fetched: fetchResult.fetched,
    kept: fetchResult.entries.length,
    dropped: fetchResult.dropped.length,
  });

  for (const dropped of fetchResult.dropped) {
    logger.info('prefilter: dropped', {
      id: dropped.entry.id,
      title: dropped.entry.title,
      reason: dropped.reason,
    });
    builder.add(projectEntry(dropped.entry, 'skipped', dropped.reason));
  }

  for (const error of fetchResult.errors) {
    logger.error('fetch: repository unavailable', {
      id: error.id,
      error: error.message,
    });
    builder.add({
      id: error.id,
      permalink: `https://github.com/${error.id}`,
      title: error.id,
      action: 'error',
      reason: 'approve: fetch failed',
      error: error.message,
    });
  }

  const relevant: ReportEntry[] = [];
  if (approve) {
    relevant.push(...fetchResult.entries);
    logger.info('stage filter: skipped', {
      mode,
      projects: relevant.length,
    });
  } else {
    const filterEntries = fetchResult.entries;
    logger.info('stage filter: classifying relevance', {
      projects: filterEntries.length,
      batchSize: cfg.github.batchSize,
    });
    const filterResult = await filterStage(filterEntries, {
      batchSize: cfg.github.batchSize,
      backend: cfg.backends.filter,
      threshold: cfg.thresholds.filter,
      logger,
      ...stages.filter,
      ...(cfg.backends.filter === 'jev'
        ? { decision: createDecisionPortFromConfig(cfg, logger) }
        : {}),
      filterOptions: {
        ...stages.filter?.filterOptions,
        modelId: cfg.models.filter,
        onUsage: (reported): void => {
          tracker.record('filter', reported);
        },
        onBatch: (info): void => {
          logger.info('stage filter: batch classified', {
            batch: info.batch,
            totalBatches: info.totalBatches,
            projects: info.projects,
          });
        },
      },
    });
    logger.info('stage filter: done', {
      relevant: filterResult.relevant.length,
      skipped: filterResult.skipped.length,
    });

    for (const skipped of filterResult.skipped) {
      logger.info('filter: not relevant', {
        id: skipped.entry.id,
        title: skipped.entry.title,
      });
      builder.add(
        projectEntry(skipped.entry, 'skipped', skipped.reason),
      );
    }

    relevant.push(...filterResult.relevant);
  }

  if (mode === 'review') {
    // Review mode stops here: record the relevant projects into the ledger
    // and do not run match/category/create/update.
    for (const entry of relevant) {
      logger.info('review: awaiting approval', {
        id: entry.id,
        title: entry.title,
      });
      builder.add(projectEntry(entry, 'relevant', 'awaiting approval'));
    }
    const ledger = mergeReviewPosts(
      await loadReviewLedger({
        ...(reviewPath !== undefined ? { path: reviewPath } : {}),
      }),
      toReviewCandidates(relevant),
      { now: clock },
    );
    await saveReviewLedger(ledger, {
      ...(reviewPath !== undefined ? { path: reviewPath } : {}),
      ...(reviewMarkdownPath !== undefined
        ? { markdownPath: reviewMarkdownPath }
        : {}),
      logger,
    });
    logger.info('review: ledger updated', {
      pending: ledger.posts.filter((post) => post.status === 'pending').length,
    });
  } else {
    const outcomes = await processRelevantProjects({
      entries: relevant,
      cfg,
      logger,
      dryRun,
      stages,
      builder,
      matchStage,
      createStage,
      updateStage,
      onUsage: (agent, reported): void => {
        tracker.record(agent, reported);
      },
    });

    // Keep `lib/tags.ts` in sync with the content: pages written with new tags
    // extend the vocabulary in the same run. In dry-run mode nothing is
    // written — the proposed new tags are only logged.
    if (cfg.github.tagsAllowNew) {
      const tags = outcomes.flatMap((outcome) => outcome.tags ?? []);
      const unknown = collectUnknownTags(tags);
      if (unknown.length > 0) {
        if (dryRun) {
          logger.info('vocabulary: new tags proposed (dry run, not written)', {
            tags: unknown,
          });
        } else {
          const update = deps.updateTagVocabulary ?? updateTagVocabulary;
          const { added } = await update(unknown);
          if (added.length > 0) {
            logger.info('vocabulary: extended TAG_VOCABULARY', { added });
          }
        }
      }
    }

    if (approve) {
      // Upsert the fetched projects first so an approved reference that was
      // not in the ledger yet still gets an entry, then record the outcome.
      let ledger = mergeReviewPosts(
        await loadReviewLedger({
          ...(reviewPath !== undefined ? { path: reviewPath } : {}),
        }),
        toReviewCandidates(relevant),
        { now: clock },
      );
      for (const error of fetchResult.errors) {
        ledger = markReviewFailed(ledger, error.id, error.message);
      }
      for (const outcome of outcomes) {
        if (
          (outcome.action === 'created' || outcome.action === 'updated') &&
          outcome.slug !== undefined
        ) {
          ledger = markReviewApproved(ledger, outcome.id, outcome.slug, {
            now: clock,
          });
        } else {
          ledger = markReviewFailed(
            ledger,
            outcome.id,
            outcome.error ?? 'not processed',
          );
        }
      }
      await saveReviewLedger(ledger, {
        ...(reviewPath !== undefined ? { path: reviewPath } : {}),
        ...(reviewMarkdownPath !== undefined
          ? { markdownPath: reviewMarkdownPath }
          : {}),
        logger,
      });
      logger.info('approve: ledger updated', {
        approved: ledger.posts.filter((post) => post.status === 'approved')
          .length,
        pending: ledger.posts.filter((post) => post.status === 'pending')
          .length,
      });
    }
  }

  const report = builder.build();

  let reportPath: string | null = null;
  if (options.writeReport !== false) {
    reportPath = await writeReport(report, {
      reportPath: options.reportPath ?? GITHUB_REPORT_FILE,
      logger,
    });
    await writeReportMarkdown(report, {
      markdownPath: markdownPathFor(reportPath),
      logger,
    });
  }

  logger.info('pipeline finished', {
    counts: report.counts,
    durationMs: Date.now() - startedAtMs,
  });
  return { report, reportPath };
}
