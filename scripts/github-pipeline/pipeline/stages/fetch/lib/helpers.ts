import { config } from '../../../../config';
import {
  fetchProjectByRef as defaultFetchProjectByRef,
  fetchProjects as defaultFetchProjects,
  repoToReportEntry,
  windowFromLookback,
  type RawGithubRepo,
  type RepoRef,
} from '../../../../github/discover';
import type { ReportEntry } from '../../../../../reddit-pipeline/shared/lib/types';
import type {
  FetchStageError,
  FetchStageOptions,
  FetchStageResult,
} from './types';

/** Human-readable message of an unknown error. */
function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/** Discovery implementation resolved from the stage options. */
function resolveFetchProjects(
  options: FetchStageOptions,
): (
  window: { after: number; before: number },
  options: { queries: readonly string[] },
) => Promise<RawGithubRepo[]> {
  return options.fetchProjects ?? defaultFetchProjects;
}

/**
 * Discover the repositories created within the configured window and
 * normalize them into report entries. The `maxProjects` limit is applied to
 * the normalized entries (the overflow is reported as `dropped`).
 *
 * When `repoRefs` is set (approve mode) each reference is fetched directly
 * and kept as-is: the window search is skipped and the failed references are
 * recorded in `errors`.
 */
export async function runFetchStage(
  options: FetchStageOptions = {},
): Promise<FetchStageResult> {
  const lookbackHours = options.lookbackHours ?? config.github.lookbackHours;
  const maxProjects = options.maxProjects ?? config.github.maxProjects;
  const queries = options.queries ?? config.github.queries;
  const now = options.now ?? new Date();
  const before = Math.floor(now.getTime() / 1000);
  const window = windowFromLookback(lookbackHours, before);

  if (options.repoRefs !== undefined) {
    return await fetchByRefs(options.repoRefs, window, options);
  }

  const fetchProjects = resolveFetchProjects(options);
  const raw = await fetchProjects(window, { queries });
  const entries = raw.map((repo) => repoToReportEntry(repo));
  const limited =
    maxProjects > 0 ? entries.slice(0, maxProjects) : entries.slice();
  const dropped: ReportEntry[] =
    maxProjects > 0 ? entries.slice(maxProjects) : [];
  return {
    window,
    fetched: raw.length,
    entries: limited,
    dropped,
    errors: [],
  };
}

/**
 * Fetch the given repository references directly, normalizing each one and
 * recording the missing/failed references as errors. The window search and
 * the `maxProjects` limit are not applied so that every explicitly approved
 * project is kept.
 */
async function fetchByRefs(
  repoRefs: readonly RepoRef[],
  window: FetchStageResult['window'],
  options: FetchStageOptions,
): Promise<FetchStageResult> {
  const fetchProjectByRef =
    options.fetchProjectByRef ?? defaultFetchProjectByRef;
  const entries: ReportEntry[] = [];
  const errors: FetchStageError[] = [];

  for (const ref of repoRefs) {
    const id = `${ref.owner}/${ref.repo}`.toLowerCase();
    try {
      const repo = await fetchProjectByRef(ref);
      if (repo === null) {
        errors.push({ id, message: 'repository not found' });
        continue;
      }
      entries.push(repoToReportEntry(repo));
    } catch (error) {
      errors.push({ id, message: errorMessage(error) });
    }
  }

  return {
    window,
    fetched: entries.length,
    entries,
    dropped: [],
    errors,
  };
}
