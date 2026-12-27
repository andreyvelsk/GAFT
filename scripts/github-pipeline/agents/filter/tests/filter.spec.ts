import type { LanguageModel } from 'ai';
import { describe, expect, it, vi } from 'vitest';

import type {
  DecisionPort,
  DecisionRequest,
  DecisionResult,
} from '../../../../reddit-pipeline/engines/decision';
import {
  createProvider,
  type GenerateObjectLike,
  type GenerateObjectOptions,
} from '../../../../reddit-pipeline/engines/generation';
import type { Logger, ReportEntry } from '../../../../reddit-pipeline/shared/lib/types';
import {
  FILTER_NOUL_CRITERIA,
  FILTER_SYSTEM_PROMPT,
  buildFilterPrompt,
  createFilterAgent,
  reconcileVerdicts,
  type FilterBatchInfo,
  type FilterVerdict,
} from '../index';

/** An injected decision port that answers `relevant` with a scripted `noul`. */
function mockDecision(script: (state: unknown) => number): {
  decision: DecisionPort;
  calls: DecisionRequest[];
} {
  const calls: DecisionRequest[] = [];
  const decision: DecisionPort = {
    decide: (request: DecisionRequest): Promise<DecisionResult> => {
      calls.push(request);
      const noul = script(request.state);
      return Promise.resolve({
        model: 'mock',
        answers: { relevant: { type: 'noul', noul } },
      });
    },
  };
  return { decision, calls };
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

/** Build a report entry with sensible defaults plus overrides. */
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

/** Build a real (but never-called) language model for the injected generator. */
function testModel(): LanguageModel {
  return createProvider({ apiKey: 'test-key' })('test/model');
}

/** A generator recording its options and answering a scripted object. */
function recordingGenerator(
  answer: (options: GenerateObjectOptions) => unknown,
): { generate: GenerateObjectLike; calls: GenerateObjectOptions[] } {
  const calls: GenerateObjectOptions[] = [];
  const generate: GenerateObjectLike = (
    options: GenerateObjectOptions,
  ): Promise<{ object: unknown }> => {
    calls.push(options);
    return Promise.resolve({ object: answer(options) });
  };
  return { generate, calls };
}

describe('FILTER_SYSTEM_PROMPT', () => {
  it('mentions the devices and the repository shape', () => {
    expect(FILTER_SYSTEM_PROMPT).toContain('GitHub repositories');
    expect(FILTER_SYSTEM_PROMPT).toContain('AYN Thor');
    expect(FILTER_SYSTEM_PROMPT).toContain('Retroid Pocket Duo');
    expect(FILTER_SYSTEM_PROMPT).toContain('Anbernic RG DDS');
    expect(FILTER_NOUL_CRITERIA.true).toContain('dual-screen Android handheld');
  });
});

describe('buildFilterPrompt', () => {
  it('serializes the compact project inputs in order', () => {
    const prompt = buildFilterPrompt([
      makeEntry({ id: 'a/one' }),
      makeEntry({ id: 'b/two', title: 'two' }),
    ]);

    expect(prompt).toContain('GitHub repositories');
    const payload: unknown = JSON.parse(prompt.split('\n\n').slice(-1)[0] ?? '[]');
    expect(payload).toEqual([
      {
        id: 'a/one',
        title: 'my-app',
        selftext: 'Dual screen app for the AYN Thor',
        external_url: 'https://github.com/owner/repo',
      },
      {
        id: 'b/two',
        title: 'two',
        selftext: 'Dual screen app for the AYN Thor',
        external_url: 'https://github.com/owner/repo',
      },
    ]);
  });
});

describe('reconcileVerdicts', () => {
  it('defaults a missing verdict to not relevant', () => {
    const entries = [makeEntry({ id: 'a/one' }), makeEntry({ id: 'b/two' })];
    const verdicts: FilterVerdict[] = [
      { id: 'b/two', relevant: true },
    ];

    expect(reconcileVerdicts(entries, verdicts)).toEqual([
      { id: 'a/one', relevant: false },
      { id: 'b/two', relevant: true },
    ]);
  });
});

describe('createFilterAgent (llm)', () => {
  it('classifies the entries through the injected generator', async () => {
    const { generate, calls } = recordingGenerator(() => ({
      verdicts: [
        { id: 'a/one', relevant: true },
        { id: 'b/two', relevant: false },
      ],
    }));
    const agent = createFilterAgent({ backend: 'llm' });

    const verdicts = await agent.classifyProjects(
      [makeEntry({ id: 'a/one' }), makeEntry({ id: 'b/two' })],
      { model: testModel(), generate, batchSize: 2 },
    );

    expect(verdicts).toEqual([
      { id: 'a/one', relevant: true },
      { id: 'b/two', relevant: false },
    ]);
    expect(calls).toHaveLength(1);
    expect(calls[0]?.system).toBe(FILTER_SYSTEM_PROMPT);
  });

  it('batches the entries and reports the batch progress', async () => {
    const onBatch = vi.fn<(info: FilterBatchInfo) => void>();
    const { generate } = recordingGenerator(() => ({
      verdicts: [{ id: 'a/one', relevant: true }],
    }));
    const agent = createFilterAgent({ backend: 'llm' });

    await agent.classifyProjects([makeEntry({ id: 'a/one' })], {
      model: testModel(),
      generate,
      batchSize: 1,
      onBatch,
    });

    expect(onBatch).toHaveBeenCalledWith({
      batch: 1,
      totalBatches: 1,
      projects: 1,
    });
  });
});

describe('createFilterAgent (jev)', () => {
  it('marks a project relevant when the noul reaches the threshold', async () => {
    const { decision, calls } = mockDecision(() => 0.9);
    const agent = createFilterAgent({ decision, threshold: 0.8 });

    const verdicts = await agent.classifyProjects([makeEntry()], {
      batchSize: 1,
    });

    expect(verdicts).toEqual([
      { id: 'owner/repo', relevant: true, probability: 0.9 },
    ]);
    expect(calls).toHaveLength(1);
    expect(calls[0]?.questions.relevant).toMatchObject({
      type: 'noul',
    });
  });

  it('marks a project irrelevant below the threshold', async () => {
    const { decision } = mockDecision(() => 0.3);
    const agent = createFilterAgent({ decision, threshold: 0.8 });

    const verdicts = await agent.classifyProjects([makeEntry()], {
      batchSize: 1,
    });

    expect(verdicts).toEqual([
      { id: 'owner/repo', relevant: false, probability: 0.3 },
    ]);
  });

  it('treats a failing decision as not relevant without failing the batch', async () => {
    const decision: DecisionPort = {
      decide: () => Promise.reject(new Error('boom')),
    };
    const agent = createFilterAgent({
      decision,
      threshold: 0.8,
      logger: silentLogger(),
    });

    const verdicts = await agent.classifyProjects([makeEntry()], {
      batchSize: 1,
    });

    expect(verdicts).toEqual([{ id: 'owner/repo', relevant: false }]);
  });
});
