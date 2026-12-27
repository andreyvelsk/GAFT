import type { LanguageModel } from 'ai';

import {
  createJevAdapter,
  type DecisionPort,
} from '../../../../reddit-pipeline/engines/decision';
import {
  createProvider,
  generateStructured,
} from '../../../../reddit-pipeline/engines/generation/lib/helpers';
import { chunk } from '../../../../reddit-pipeline/shared/lib/helpers';
import { createLogger } from '../../../../reddit-pipeline/shared/lib/logger';
import { DEFAULT_MODELS } from '../../../shared/lib/constants';
import type {
  Logger,
  ModelUsage,
  ReportEntry,
} from '../../../../reddit-pipeline/shared/lib/types';
import {
  filterResponseSchema,
  type FilterAgent,
  type FilterAgentOptions,
  type FilterBatchInfo,
  type FilterOptions,
  type FilterProjectInput,
  type FilterVerdict,
  type FilterVerdicts,
} from './types';

/** System prompt describing the relevance-classification task. */
export const FILTER_SYSTEM_PROMPT = [
  'You classify GitHub repositories discovered by a keyword search for a blog',
  'that lists projects (games, apps, ports, emulators, launchers, tools,',
  'companions) built for dual-screen Android handhelds such as the AYN Thor,',
  'the Retroid Pocket Duo and the Anbernic RG DDS.',
  '',
  'A repository is RELEVANT when it presents a concrete, downloadable project',
  'for one of these devices: a game, an app, a port, an emulator, a launcher, a',
  'tool, or a companion utility. A description naming the device, dual-screen',
  'or second-screen support, an APK or a release are strong positive signals.',
  '',
  'A repository is NOT relevant when it is a general Android or emulation',
  'project with no connection to these handhelds or their dual screens, a',
  'personal dotfiles or configuration repository, a theme or wallpaper pack, a',
  'documentation-only repository, or an unrelated project that merely shares a',
  'name (e.g. the Marvel character Thor or the Norse mythology).',
  '',
  'Return a JSON object of the shape {"verdicts": [ ... ]} with one object per',
  'input repository, in the SAME order as the input, using the exact input `id`',
  'and a boolean `relevant` field.',
].join('\n');

/** Jev instructions reworded from {@link FILTER_SYSTEM_PROMPT}. */
const FILTER_NOUL_INSTRUCTIONS = [
  'Decide whether this GitHub repository presents a concrete project (a game,',
  'an app, a port, an emulator, a launcher, a tool or a companion utility) built',
  'or released for a dual-screen Android handheld such as the AYN Thor, the',
  'Retroid Pocket Duo or the Anbernic RG DDS. Report the probability that a blog',
  'listing such projects should include this repository.',
].join(' ');

/** Both outcomes of the Jev relevance question, reworded from the prompt. */
export const FILTER_NOUL_CRITERIA: { true: string; false: string } = {
  true: [
    'The repository presents a concrete project (a game, an app, a port, an',
    'emulator, a launcher, a tool or a companion utility) built or released for a',
    'dual-screen Android handheld such as the AYN Thor, the Retroid Pocket Duo',
    'or the Anbernic RG DDS, and its name, description or topics name the device,',
    'its dual screens or a second-screen companion, or it offers an APK, a',
    'release or a store link.',
  ].join(' '),
  false: [
    'The repository is a general Android or emulation project with no connection',
    'to these handhelds or their dual screens; or a personal dotfiles or',
    'configuration repository, a theme or wallpaper pack, a documentation-only',
    'repository; or an unrelated project that merely shares a name with the',
    'device.',
  ].join(' '),
};

/** Map a report entry onto the compact shape sent to the model. */
function toProjectInput(entry: ReportEntry): FilterProjectInput {
  return {
    id: entry.id,
    title: entry.title,
    selftext: entry.selftext,
    external_url: entry.external_url,
  };
}

/** Build the user prompt for a batch of report entries. */
export function buildFilterPrompt(entries: readonly ReportEntry[]): string {
  const projects = entries.map((entry) => toProjectInput(entry));
  return [
    'Classify the relevance of each of the following GitHub repositories.',
    'Return ONLY a JSON object {"verdicts": [...]}, one object per repository,',
    'preserving the input order.',
    '',
    JSON.stringify(projects, null, 2),
  ].join('\n');
}

/**
 * Reconcile the model verdicts with the input entries: the result always has
 * the same length and order as the input, and any missing id defaults to
 * `relevant: false`.
 */
export function reconcileVerdicts(
  entries: readonly ReportEntry[],
  verdicts: readonly FilterVerdict[],
): FilterVerdicts {
  const relevantById = new Map<string, boolean>();
  for (const verdict of verdicts) {
    relevantById.set(verdict.id, verdict.relevant);
  }
  return entries.map((entry) => ({
    id: entry.id,
    relevant: relevantById.get(entry.id) ?? false,
  }));
}

/** Resolve the language model used by the filter agent. */
function resolveFilterModel(options: FilterOptions): LanguageModel {
  if (options.model !== undefined) {
    return options.model;
  }
  const provider = createProvider(options.provider ?? {});
  return provider(options.modelId ?? DEFAULT_MODELS.filter);
}

/** Classify a single batch of report entries with the LLM backend. */
async function classifyBatchLlm(
  entries: readonly ReportEntry[],
  options: FilterOptions = {},
): Promise<FilterVerdicts> {
  if (entries.length === 0) {
    return [];
  }

  const model = resolveFilterModel(options);
  const response = await generateStructured({
    model,
    schema: filterResponseSchema,
    system: FILTER_SYSTEM_PROMPT,
    prompt: buildFilterPrompt(entries),
    temperature: 0,
    schemaName: 'filter_verdicts',
    schemaDescription:
      'Object with a `verdicts` array (id + boolean) for every input repository',
    agent: 'filter',
    ...(options.generate !== undefined ? { generate: options.generate } : {}),
    ...(options.maxRepairAttempts !== undefined
      ? { maxRepairAttempts: options.maxRepairAttempts }
      : {}),
    ...(options.onUsage !== undefined ? { onUsage: options.onUsage } : {}),
  });

  return reconcileVerdicts(entries, response.verdicts);
}

/** Resolve the batch size of a call, falling back to the agent default. */
function resolveBatchSize(
  callOptions: FilterOptions,
  agentBatchSize: number | undefined,
): number {
  return callOptions.batchSize ?? agentBatchSize ?? 10;
}

/** Create the LLM-backed filter agent. */
function createLlmFilterAgent(options: FilterAgentOptions): FilterAgent {
  return {
    async classifyProjects(
      entries: readonly ReportEntry[],
      callOptions: FilterOptions = {},
    ): Promise<FilterVerdicts> {
      if (entries.length === 0) {
        return [];
      }

      const batchSize = resolveBatchSize(callOptions, undefined);
      const batches = chunk(entries, batchSize);
      const model =
        callOptions.model ??
        options.model ??
        createProvider(options.provider ?? {})(
          callOptions.modelId ?? options.modelId ?? DEFAULT_MODELS.filter,
        );
      const generate = callOptions.generate ?? options.generate;
      const maxRepairAttempts =
        callOptions.maxRepairAttempts ?? options.maxRepairAttempts;
      const onUsage = callOptions.onUsage ?? options.onUsage;
      const verdicts: FilterVerdict[] = [];
      for (const [index, batch] of batches.entries()) {
        verdicts.push(
          ...(await classifyBatchLlm(batch, {
            ...callOptions,
            model,
            ...(generate !== undefined ? { generate } : {}),
            ...(maxRepairAttempts !== undefined ? { maxRepairAttempts } : {}),
            ...(onUsage !== undefined ? { onUsage } : {}),
          })),
        );
        if (callOptions.onBatch !== undefined) {
          const info: FilterBatchInfo = {
            batch: index + 1,
            totalBatches: batches.length,
            projects: batch.length,
          };
          callOptions.onBatch(info);
        }
      }
      return verdicts;
    },
  };
}

/**
 * Classify a single project with the decision port. A failure of the port must
 * not fail the whole batch: the error is logged and the project is treated as
 * not relevant (consistent with the `reconcileVerdicts` default).
 */
async function classifyProjectJev(
  entry: ReportEntry,
  decision: DecisionPort,
  threshold: number,
  logger: Logger,
  onUsage?: (usage: ModelUsage) => void,
): Promise<FilterVerdict> {
  try {
    const result = await decision.decide({
      state: toProjectInput(entry),
      questions: {
        relevant: {
          type: 'noul',
          instructions: FILTER_NOUL_INSTRUCTIONS,
          criteria: FILTER_NOUL_CRITERIA,
        },
      },
    });
    if (result.usage !== undefined) {
      onUsage?.(result.usage);
    }
    const answer = result.answers.relevant;
    if (answer?.type !== 'noul') {
      return { id: entry.id, relevant: false };
    }
    return {
      id: entry.id,
      relevant: answer.noul >= threshold,
      probability: answer.noul,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    logger.warn('filter decision failed; treating project as not relevant', {
      id: entry.id,
      error: message,
    });
    return { id: entry.id, relevant: false };
  }
}

/** Create the Jev-backed filter agent. */
function createJevFilterAgent(
  decision: DecisionPort,
  threshold: number,
  logger: Logger,
  onUsage?: (usage: ModelUsage) => void,
): FilterAgent {
  return {
    async classifyProjects(
      entries: readonly ReportEntry[],
      options: FilterOptions = {},
    ): Promise<FilterVerdicts> {
      if (entries.length === 0) {
        return [];
      }

      const batchSize = resolveBatchSize(options, undefined);
      const batches = chunk(entries, batchSize);
      const verdicts: FilterVerdict[] = [];
      for (const [index, batch] of batches.entries()) {
        for (const entry of batch) {
          verdicts.push(
            await classifyProjectJev(
              entry,
              decision,
              threshold,
              logger,
              options.onUsage ?? onUsage,
            ),
          );
        }
        if (options.onBatch !== undefined) {
          const info: FilterBatchInfo = {
            batch: index + 1,
            totalBatches: batches.length,
            projects: batch.length,
          };
          options.onBatch(info);
        }
      }
      return verdicts;
    },
  };
}

/**
 * Create a filter agent for the requested backend. `llm` (the default) batches
 * the repositories into single structured-generation calls; `jev` classifies
 * each project with its own `noul` question over the decision port. Passing
 * `options.decision` selects the Jev branch and injects the port (used by
 * tests).
 */
export function createFilterAgent(
  options: FilterAgentOptions = {},
): FilterAgent {
  const backend = options.backend ?? 'llm';
  if (backend === 'jev' || options.decision !== undefined) {
    const logger = options.logger ?? createLogger();
    const decision =
      options.decision ??
      createJevAdapter(
        options.logger !== undefined ? { logger: options.logger } : {},
      );
    return createJevFilterAgent(
      decision,
      options.threshold ?? 0.8,
      logger,
      options.onUsage,
    );
  }
  return createLlmFilterAgent(options);
}

/** Classify report entries in batches (thin convenience wrapper). */
export function classifyProjects(
  entries: readonly ReportEntry[],
  options: FilterOptions = {},
): Promise<FilterVerdicts> {
  return createFilterAgent({ backend: 'llm' }).classifyProjects(entries, {
    ...options,
    batchSize: entries.length === 0 ? 1 : entries.length,
  });
}
