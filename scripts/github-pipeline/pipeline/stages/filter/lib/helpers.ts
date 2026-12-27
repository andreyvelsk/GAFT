import {
  createFilterAgent,
  type FilterOptions,
  type FilterVerdicts,
} from '../../../../agents/filter';
import type {
  DecisionBackend,
  DecisionPort,
} from '../../../../../reddit-pipeline/engines/decision';
import type {
  Logger,
  ReportEntry,
} from '../../../../../reddit-pipeline/shared/lib/types';

/** Options accepted by the filter stage. */
export interface FilterStageOptions {
  /** Number of projects per LLM request (defaults to 10). */
  batchSize?: number;

  /** Decision backend of the filter agent (`llm` by default). */
  backend?: DecisionBackend;

  /** Jev: probability threshold above which a project is relevant. */
  threshold?: number;

  /** Structured logger shared with the filter agent. */
  logger?: Logger;

  /** Injected decision port (selects the Jev backend). */
  decision?: DecisionPort;

  /** Options forwarded to the filter agent (model, generator, …). */
  filterOptions?: FilterOptions;

  /** Injected classifier (used by tests). */
  classify?: (
    entries: readonly ReportEntry[],
    options: FilterOptions,
  ) => Promise<FilterVerdicts>;
}

/** A project skipped because the filter agent marked it irrelevant. */
export interface SkippedProject {
  /** Project that was skipped. */
  entry: ReportEntry;

  /** Reason for skipping. */
  reason: string;
}

/** Result of the filter stage. */
export interface FilterStageResult {
  /** Projects the agent marked as relevant. */
  relevant: ReportEntry[];

  /** Projects the agent marked as irrelevant. */
  skipped: SkippedProject[];
}

/**
 * Classify the entries with the filter agent and split them into relevant and
 * skipped. The verdicts are reconciled by id, so an entry without a verdict
 * is treated as not relevant.
 */
export async function runFilterStage(
  entries: readonly ReportEntry[],
  options: FilterStageOptions = {},
): Promise<FilterStageResult> {
  if (entries.length === 0) {
    return { relevant: [], skipped: [] };
  }

  const classify =
    options.classify ??
    ((
      input: readonly ReportEntry[],
      classifyOptions: FilterOptions,
    ): Promise<FilterVerdicts> =>
      createFilterAgent({
        ...(options.backend !== undefined ? { backend: options.backend } : {}),
        ...(options.threshold !== undefined
          ? { threshold: options.threshold }
          : {}),
        ...(options.logger !== undefined ? { logger: options.logger } : {}),
        ...(options.decision !== undefined ? { decision: options.decision } : {}),
      }).classifyProjects(input, classifyOptions));

  const verdicts = await classify(entries, {
    ...(options.batchSize !== undefined
      ? { batchSize: options.batchSize }
      : {}),
    ...(options.filterOptions !== undefined
      ? { ...options.filterOptions }
      : {}),
  });

  const relevantById = new Map<string, boolean>();
  for (const verdict of verdicts) {
    relevantById.set(verdict.id, verdict.relevant);
  }

  const relevant: ReportEntry[] = [];
  const skipped: SkippedProject[] = [];
  for (const entry of entries) {
    const relevantFlag = relevantById.get(entry.id);
    if (relevantFlag === true) {
      relevant.push(entry);
    } else {
      const probability = verdicts.find(
        (verdict) => verdict.id === entry.id,
      )?.probability;
      const reason =
        probability !== undefined
          ? `filter: not relevant (probability ${probability.toFixed(2)})`
          : 'filter: not relevant';
      skipped.push({ entry, reason });
    }
  }
  return { relevant, skipped };
}
