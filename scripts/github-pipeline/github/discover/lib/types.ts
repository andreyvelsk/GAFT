import { z } from 'zod';

/**
 * Repository item as returned by the GitHub search API. Only the fields the
 * pipeline relies on are declared; unknown fields are preserved via
 * `passthrough`.
 */
export const githubRepoSchema = z
  .object({
    id: z.coerce.number(),
    name: z.string(),
    full_name: z.string(),
    description: z.string().nullish(),
    html_url: z.string(),
    created_at: z.string(),
    pushed_at: z.string().nullish(),
    stargazers_count: z.coerce.number().default(0),
    topics: z.array(z.string()).default([]),
    fork: z.boolean().default(false),
    archived: z.boolean().default(false),
    owner: z.object({ login: z.string() }).passthrough().nullish(),
  })
  .passthrough();

export type RawGithubRepo = z.infer<typeof githubRepoSchema>;

/** Envelope returned by the repository search endpoint. */
export const searchResponseSchema = z.object({
  total_count: z.coerce.number().default(0),
  items: z.array(githubRepoSchema).default([]),
});

export type SearchResponse = z.infer<typeof searchResponseSchema>;

/** Time window (Unix seconds) the repositories were created within. */
export interface DiscoverWindow {
  /** Window start (inclusive), Unix seconds. */
  after: number;

  /** Window end (inclusive), Unix seconds. */
  before: number;
}

/** Options accepted by the discovery helpers. */
export interface DiscoverOptions {
  /**
   * `fetch` implementation used for the GitHub API requests (defaults to the
   * global `fetch`; tests inject a stub here).
   */
  fetchImpl?: typeof fetch;

  /** GitHub API token override (defaults to `GITHUB_TOKEN`). */
  token?: string;
}

/** Options accepted by `fetchProjects`. */
export interface FetchProjectsOptions extends DiscoverOptions {
  /** Keyword queries of the search (one search request per query). */
  queries: readonly string[];
}

/** A GitHub repository reference in the `owner/repo` form. */
export interface RepoRef {
  /** Repository owner (GitHub user or organization login). */
  owner: string;

  /** Repository name. */
  repo: string;
}
