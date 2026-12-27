import type { RawGithubRepo, RepoRef } from '../../../../github/discover';
import type { ReportEntry } from '../../../../../reddit-pipeline/shared/lib/types';

/** Options accepted by the fetch stage. */
export interface FetchStageOptions {
  /** Lookback window in hours (defaults to the config value). */
  lookbackHours?: number;

  /** Maximum number of projects to keep, 0 = unlimited. */
  maxProjects?: number;

  /** Keyword queries of the repository search. */
  queries?: readonly string[];

  /** Reference time of the window (defaults to now). */
  now?: Date;

  /**
   * Repository references to fetch directly (approve mode). When set, the
   * window search is skipped.
   */
  repoRefs?: readonly RepoRef[];

  /** Injected discovery implementation (used by tests). */
  fetchProjects?: (
    window: { after: number; before: number },
    options: { queries: readonly string[] },
  ) => Promise<RawGithubRepo[]>;

  /** Injected single-repository fetch (used by tests). */
  fetchProjectByRef?: (ref: RepoRef) => Promise<RawGithubRepo | null>;
}

/** A repository reference that could not be fetched. */
export interface FetchStageError {
  /** The `owner/repo` reference. */
  id: string;

  /** Human-readable failure reason. */
  message: string;
}

/** Result of the fetch stage. */
export interface FetchStageResult {
  /** Discovery window (Unix seconds). */
  window: { after: number; before: number };

  /** Number of repositories the discovery returned. */
  fetched: number;

  /** Normalized entries, limited by `maxProjects`. */
  entries: ReportEntry[];

  /** Projects dropped by the `maxProjects` limit (kept for the report). */
  dropped: ReportEntry[];

  /** References that could not be fetched (approve mode). */
  errors: FetchStageError[];
}
