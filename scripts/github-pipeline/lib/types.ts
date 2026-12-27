import type { AppConfig } from '../config/lib/types';
import type { OrchestratorOptions } from '../pipeline/orchestrator';
import type { RunReport } from '../../reddit-pipeline/pipeline/report';
import type { Logger } from '../../reddit-pipeline/shared/lib/types';
import type { RepoRef } from '../github/discover';

/** Parsed command-line arguments of the github pipeline. */
export interface CliArgs {
  /** `--help` was requested. */
  help?: boolean;

  /** Lookback window in hours. */
  lookbackHours?: number;

  /** Maximum number of projects per run (0 = unlimited). */
  maxProjects?: number;

  /** Minimum star count of a repository (0 = prefilter disabled). */
  minStars?: number;

  /** Keyword queries of the repository search (`;`-separated). */
  queries?: string[];

  /** Number of projects per LLM batch. */
  batchSize?: number;

  /** Override the pipeline mode. */
  mode?: 'review' | 'full' | 'approve';

  /** Repository references to approve (enables approve mode). */
  approveRepoRefs?: RepoRef[];

  /** Decision backend of the filter agent. */
  filterBackend?: 'jev' | 'llm';

  /** Decision backend of the match agent. */
  matchBackend?: 'jev' | 'llm';

  /** Decision backend of the category agent. */
  categoryBackend?: 'jev' | 'llm';

  /** Jev (System One) base URL. */
  decisionsBaseUrl?: string;

  /** Jev (System One) model. */
  decisionsModel?: string;

  /** Model override for every agent. */
  filterModel?: string;
  matchModel?: string;
  createModel?: string;
  updateModel?: string;
  categoryModel?: string;

  /** Confidence threshold override for the decision agents. */
  filterThreshold?: number;
  matchThreshold?: number;
  categoryThreshold?: number;

  /** Do not write any files. */
  dryRun?: boolean;

  /** JSON report path. */
  reportPath?: string;

  /** Whether to write the report to disk. */
  writeReport?: boolean;

  /** Reference time for the fetch window (ISO-8601). */
  now?: Date;
}

/** Injectable dependencies of `runCli` (used by tests). */
export interface CliDependencies {
  /** Raw command-line arguments (defaults to none). */
  argv?: readonly string[];

  /** Configuration loader override (used by tests). */
  loadConfig?: () => AppConfig;

  /** Pipeline runner override (used by tests). */
  runPipeline?: (options: OrchestratorOptions) => Promise<{
    report: RunReport;
    reportPath: string | null;
  }>;

  /** Logger factory override (used by tests). */
  createLogger?: () => Logger;

  /** Line writer override (used by tests). */
  write?: (line: string) => void;
}

/** Result of a CLI run. */
export interface CliResult {
  /** Process exit code. */
  exitCode: number;

  /** The pipeline result, or `null` when no run happened. */
  result: { report: RunReport; reportPath: string | null } | null;
}
