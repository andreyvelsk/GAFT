import type { AppConfig } from '../../../config/lib/types';
import type { AgentName } from '../../../../reddit-pipeline/engines/model';
import type { PricingTable } from '../../../../reddit-pipeline/shared/lib/pricing';
import type { Logger, ReportEntry } from '../../../../reddit-pipeline/shared/lib/types';
import type { RunReport } from '../../../../reddit-pipeline/pipeline/report';
import type { RepoRef } from '../../../github/discover';
import type { UpdateTagVocabularyOptions, UpdateTagVocabularyResult } from '../../../../reddit-pipeline/pipeline/vocabulary';
import type {
  CreateStageOptions,
  CreateStageResult,
} from '../../../../reddit-pipeline/pipeline/stages/create';
import type {
  FetchStageOptions,
  FetchStageResult,
} from '../../stages/fetch';
import type {
  FilterStageOptions,
  FilterStageResult,
} from '../../stages/filter';
import type {
  MatchStageOptions,
  MatchStageResult,
} from '../../../../reddit-pipeline/pipeline/stages/match';
import type {
  UpdateStageOptions,
  UpdateStageResult,
} from '../../../../reddit-pipeline/pipeline/stages/update';

/** Per-stage option overrides passed to the orchestrator. */
export interface OrchestratorStageOptions {
  fetch?: FetchStageOptions;
  filter?: FilterStageOptions;
  match?: MatchStageOptions;
  create?: CreateStageOptions;
  update?: UpdateStageOptions;
}

/** Injectable stage implementations (used by tests). */
export interface OrchestratorDependencies {
  fetchStage?: (options: FetchStageOptions) => Promise<FetchStageResult>;

  filterStage?: (
    entries: readonly ReportEntry[],
    options: FilterStageOptions,
  ) => Promise<FilterStageResult>;

  matchStage?: (
    entries: readonly ReportEntry[],
    options: MatchStageOptions,
  ) => Promise<MatchStageResult>;

  createStage?: (
    entry: ReportEntry,
    options: CreateStageOptions,
  ) => Promise<CreateStageResult>;

  updateStage?: (
    entry: ReportEntry,
    slug: string,
    options: UpdateStageOptions,
  ) => Promise<UpdateStageResult>;

  /**
   * Injected vocabulary updater (used by tests). Defaults to the real
   * `updateTagVocabulary` that edits `lib/tags.ts`.
   */
  updateTagVocabulary?: (
    tags: readonly string[],
    options?: UpdateTagVocabularyOptions,
  ) => UpdateTagVocabularyResult | Promise<UpdateTagVocabularyResult>;
}

/** Options accepted by `runPipeline`. */
export interface OrchestratorOptions {
  /** Resolved configuration (defaults to the process environment). */
  config?: AppConfig;

  /** Reference time used for the fetch window and the report (defaults to now). */
  now?: Date;

  /** Structured logger (defaults to a plain stdout logger). */
  logger?: Logger;

  /** Destination of the run report (defaults to `GITHUB_REPORT_FILE`). */
  reportPath?: string;

  /**
   * Repository references (`owner/repo`) to approve (approve mode). When set
   * together with `config.github.mode === 'approve'`, only these projects are
   * fetched and processed.
   */
  approveRepoRefs?: readonly RepoRef[];

  /**
   * Destination of the review ledger JSON (defaults to
   * `GITHUB_REVIEW_FILE`).
   */
  reviewPath?: string;

  /**
   * Destination of the review ledger Markdown (defaults to
   * `GITHUB_REVIEW_MARKDOWN_FILE`).
   */
  reviewMarkdownPath?: string;

  /**
   * Model price table used to estimate LLM costs. When omitted it is loaded
   * from OpenRouter at the start of the run (degrading to an empty table on
   * failure).
   */
  pricing?: PricingTable;

  /** When `false`, the report is not written to disk (defaults to `true`). */
  writeReport?: boolean;

  /** Per-stage option overrides. */
  stages?: OrchestratorStageOptions;

  /** Injected stage implementations. */
  deps?: OrchestratorDependencies;
}

/** Result of a pipeline run. */
export interface OrchestratorResult {
  /** The run report. */
  report: RunReport;

  /** Path of the written report, or `null` when it was not written. */
  reportPath: string | null;
}

/** Stable order of the agents in the usage report. */
export const AGENT_ORDER: readonly AgentName[] = [
  'filter',
  'match',
  'category',
  'create',
  'update',
];
