import { githubJson } from '../../../../reddit-pipeline/github/client';
import { FetchError } from '../../../../reddit-pipeline/shared/lib/errors';
import type { ReportEntry } from '../../../../reddit-pipeline/shared/lib/types';
import {
  MAX_SEARCH_PAGES,
  SEARCH_PAGE_SIZE,
} from '../../../shared/lib/constants';
import {
  githubRepoSchema,
  searchResponseSchema,
  type DiscoverOptions,
  type DiscoverWindow,
  type FetchProjectsOptions,
  type RawGithubRepo,
  type RepoRef,
} from './types';

/** Seconds in one hour. */
const SECONDS_PER_HOUR = 3600;

/** Polite pause (ms) between paginated search requests. */
const POLITE_DELAY_MS = 1000;

/** ISO date (`YYYY-MM-DD`) of a Unix timestamp. */
function isoDate(unixSeconds: number): string {
  return new Date(unixSeconds * 1000).toISOString().slice(0, 10);
}

/** Unix seconds of an ISO-8601 timestamp string, or `null` when unparsable. */
function unixSeconds(iso: string): number | null {
  const ms = new Date(iso).getTime();
  return Number.isNaN(ms) ? null : Math.trunc(ms / 1000);
}

/** Whether a repository was created within the given window. */
function inWindow(repo: RawGithubRepo, window: DiscoverWindow): boolean {
  const created = unixSeconds(repo.created_at);
  return created !== null && created >= window.after && created <= window.before;
}

/** Build the search qualifier restricting the results to a creation window. */
export function windowQualifier(window: DiscoverWindow): string {
  return `created:>=${isoDate(window.after)}`;
}

/** Build the search URL of one query for the given page. */
export function searchUrl(
  query: string,
  window: DiscoverWindow,
  page: number,
): string {
  const params = new URLSearchParams({
    q: `${query} ${windowQualifier(window)}`,
    sort: 'created',
    order: 'asc',
    per_page: String(SEARCH_PAGE_SIZE),
    page: String(page),
  });
  return `/search/repositories?${params.toString()}`;
}

/** Search a single query, paginating forward until the window is exhausted. */
async function searchOne(
  query: string,
  window: DiscoverWindow,
  options: DiscoverOptions,
): Promise<RawGithubRepo[]> {
  const repos: RawGithubRepo[] = [];
  for (let page = 1; page <= MAX_SEARCH_PAGES; page += 1) {
    const response = await githubJson(
      searchUrl(query, window, page),
      searchResponseSchema,
      options.fetchImpl !== undefined
        ? { fetchImpl: options.fetchImpl }
        : {},
    );
    const items = response.items.filter((repo) => inWindow(repo, window));
    repos.push(...items);
    if (items.length < SEARCH_PAGE_SIZE) {
      break;
    }
    await new Promise((resolve) => setTimeout(resolve, POLITE_DELAY_MS));
  }
  return repos;
}

/**
 * Discover the repositories matching the configured keyword queries that were
 * created within the window. The results of all queries are merged, de-duped
 * by `full_name` and sorted by creation time (ascending).
 */
export async function fetchProjects(
  window: DiscoverWindow,
  options: FetchProjectsOptions,
): Promise<RawGithubRepo[]> {
  const byName = new Map<string, RawGithubRepo>();
  for (const query of options.queries) {
    const found = await searchOne(query, window, options);
    for (const repo of found) {
      const key = repo.full_name.toLowerCase();
      if (!byName.has(key)) {
        byName.set(key, repo);
      }
    }
  }
  const repos = [...byName.values()];
  repos.sort((a, b) => a.created_at.localeCompare(b.created_at));
  return repos;
}

/** Parse an `owner/repo` reference; `null` when the input is neither. */
export function parseRepoRef(value: string): RepoRef | null {
  const match = /^([\w.-]+)\/([\w.-]+)$/.exec(value.trim());
  const owner = match?.[1];
  const repo = match?.[2];
  if (owner === undefined || repo === undefined) {
    return null;
  }
  return { owner, repo };
}

/** Fetch a single repository by its `owner/repo` reference; `null` when absent. */
export async function fetchProjectByRef(
  ref: RepoRef,
  options: DiscoverOptions = {},
): Promise<RawGithubRepo | null> {
  const requestOptions =
    options.fetchImpl !== undefined ? { fetchImpl: options.fetchImpl } : {};
  try {
    return await githubJson(
      `/repos/${ref.owner}/${ref.repo}`,
      githubRepoSchema,
      requestOptions,
    );
  } catch (error) {
    if (error instanceof FetchError && error.status === 404) {
      return null;
    }
    throw error;
  }
}

/**
 * Normalize a repository into the synthetic report entry the pipeline stages
 * consume: the repository plays the role of a "post" whose body is the
 * description plus the repository topics.
 */
export function repoToReportEntry(repo: RawGithubRepo): ReportEntry {
  const topics =
    repo.topics.length > 0 ? `Topics: ${repo.topics.join(', ')}` : '';
  const selftext = [repo.description ?? '', topics]
    .filter((part) => part !== '')
    .join('\n\n');
  const created = unixSeconds(repo.created_at) ?? 0;

  return {
    id: repo.full_name.toLowerCase(),
    title: repo.name,
    author: repo.owner?.login ?? '',
    created_utc: created,
    permalink: repo.html_url,
    selftext,
    external_url: repo.html_url,
    flair: '',
    images: [],
    video_url: '',
  };
}

/** Build the discovery window of a lookback in hours ending at `before`. */
export function windowFromLookback(
  lookbackHours: number,
  before: number,
): DiscoverWindow {
  return {
    after: before - Math.trunc(lookbackHours * SECONDS_PER_HOUR),
    before,
  };
}
