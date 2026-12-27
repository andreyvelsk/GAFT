import type { LanguageModel } from 'ai';
import { z } from 'zod';

import type { DecisionBackend, DecisionPort } from '../../../../reddit-pipeline/engines/decision';
import type {
  GenerateObjectLike,
  ProviderOptions,
} from '../../../../reddit-pipeline/engines/generation/lib/types';
import type {
  Logger,
  ModelUsage,
  ReportEntry,
} from '../../../../reddit-pipeline/shared/lib/types';

/** Relevance verdict of a single project. */
export const filterVerdictSchema = z.object({
  /** Report entry id (the `owner/repo` repository reference). */
  id: z.string(),

  /** Whether the repository presents a project relevant to the blog. */
  relevant: z.boolean(),

  /** Calibrated probability that the project is relevant (0..1), when available. */
  probability: z.number().min(0).max(1).optional(),
});

export type FilterVerdict = z.infer<typeof filterVerdictSchema>;

/** Batch of relevance verdicts (public output of the agent). */
export const filterVerdictsSchema = z.array(filterVerdictSchema);

export type FilterVerdicts = z.infer<typeof filterVerdictsSchema>;

/**
 * LLM-facing response schema. The root is an object with a `verdicts` array
 * because several providers (e.g. OpenAI structured outputs) do not support a
 * top-level array; the agent unwraps it into `FilterVerdicts`.
 */
export const filterResponseSchema = z.object({
  verdicts: z.array(filterVerdictSchema),
});

export type FilterResponse = z.infer<typeof filterResponseSchema>;

/** Progress info of a single classification batch. */
export interface FilterBatchInfo {
  /** Index of the batch (starting at 1). */
  batch: number;

  /** Total number of batches. */
  totalBatches: number;

  /** Number of projects in this batch. */
  projects: number;
}

/** Subset of a report entry sent to the model. */
export interface FilterProjectInput {
  id: string;
  title: string;
  selftext: string;
  external_url: string;
}

/** Options accepted by the filter agent. */
export interface FilterOptions {
  /** Pre-built language model (used by tests / callers). */
  model?: LanguageModel;

  /** OpenRouter provider settings override. */
  provider?: ProviderOptions;

  /** Model id used to build the fallback language model. */
  modelId?: string;

  /** Injected structured generator (used by tests). */
  generate?: GenerateObjectLike;

  /** Number of self-repair attempts on invalid output (defaults to `2`). */
  maxRepairAttempts?: number;

  /** Number of projects sent per LLM request (defaults to the config value). */
  batchSize?: number;

  /** Called after every model call with its token usage. */
  onUsage?: (usage: ModelUsage) => void;

  /** Progress callback invoked after each classified batch. */
  onBatch?: (info: FilterBatchInfo) => void;
}

/** Options accepted by {@link createFilterAgent}. */
export interface FilterAgentOptions {
  /** Backend that resolves relevance (`llm` by default, the current behaviour). */
  backend?: DecisionBackend;

  /** Jev: probability threshold above which a project is relevant. */
  threshold?: number;

  /** Injected decision port (used by tests; forces the Jev branch). */
  decision?: DecisionPort;

  /** LLM: language model override; built from `provider` when omitted. */
  model?: LanguageModel;

  /** LLM: model id used to build the fallback language model. */
  modelId?: string;

  /** LLM: OpenRouter provider options used to build the fallback model. */
  provider?: ProviderOptions;

  /** LLM: injected structured generator (used by tests). */
  generate?: GenerateObjectLike;

  /** LLM: self-repair attempts after the first invalid output. */
  maxRepairAttempts?: number;

  /** Called after every model call with its token usage. */
  onUsage?: (usage: ModelUsage) => void;

  /** Structured logger shared by both backends. */
  logger?: Logger;
}

/** Relevance-classification agent selected by backend. */
export interface FilterAgent {
  /** Classify report entries into relevance verdicts. */
  classifyProjects(
    entries: readonly ReportEntry[],
    options?: FilterOptions,
  ): Promise<FilterVerdicts>;
}
