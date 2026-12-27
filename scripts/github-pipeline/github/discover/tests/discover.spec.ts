import { describe, expect, it } from 'vitest';

import {
  fetchProjects,
  githubRepoSchema,
  parseRepoRef,
  repoToReportEntry,
  searchUrl,
  windowFromLookback,
  windowQualifier,
  type RawGithubRepo,
} from '../index';

/** Fixed window used to keep the URLs deterministic. */
const WINDOW = { after: 1767225600, before: 1767312000 }; // 2026-01-01 ±12h

/** Build a repository item with sensible defaults plus overrides. */
function repo(overrides: Partial<RawGithubRepo> = {}): RawGithubRepo {
  return {
    id: 1,
    name: 'my-app',
    full_name: 'someone/my-app',
    description: 'Dual screen app for the AYN Thor',
    html_url: 'https://github.com/someone/my-app',
    created_at: '2026-01-01T10:00:00.000Z',
    pushed_at: '2026-01-01T11:00:00.000Z',
    stargazers_count: 12,
    topics: ['ayn-thor', 'android'],
    fork: false,
    archived: false,
    owner: { login: 'someone' },
    ...overrides,
  };
}

/** Wrap repositories into a search response body. */
function searchBody(items: RawGithubRepo[]): string {
  return JSON.stringify({ total_count: items.length, items });
}

/** A `fetch` stub answering search requests from a scripted responder. */
function fetchStub(respond: (url: URL) => string): typeof fetch {
  const stub: typeof fetch = (input: RequestInfo | URL): Promise<Response> => {
    const raw =
      typeof input === 'string'
        ? input
        : input instanceof URL
          ? input.href
          : input.url;
    const url = new URL(raw);
    return Promise.resolve(
      new Response(respond(url), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
  };
  return stub;
}

describe('windowQualifier', () => {
  it('restricts the search to the start date of the window', () => {
    expect(windowQualifier(WINDOW)).toBe('created:>=2026-01-01');
  });
});

describe('searchUrl', () => {
  it('builds the paginated search URL of one query', () => {
    const url = new URL(searchUrl('"ayn thor"', WINDOW, 2), 'https://x.test');
    expect(url.pathname).toBe('/search/repositories');
    expect(url.searchParams.get('q')).toBe(
      '"ayn thor" created:>=2026-01-01',
    );
    expect(url.searchParams.get('sort')).toBe('created');
    expect(url.searchParams.get('order')).toBe('asc');
    expect(url.searchParams.get('per_page')).toBe('100');
    expect(url.searchParams.get('page')).toBe('2');
  });
});

describe('parseRepoRef', () => {
  it('parses owner/repo references', () => {
    expect(parseRepoRef('owner/repo')).toEqual({ owner: 'owner', repo: 'repo' });
  });

  it('returns null for anything else', () => {
    expect(parseRepoRef('owner')).toBeNull();
    expect(parseRepoRef('owner/repo/extra')).toBeNull();
    expect(parseRepoRef('')).toBeNull();
  });
});

describe('repoToReportEntry', () => {
  it('normalizes a repository into a synthetic report entry', () => {
    const entry = repoToReportEntry(repo());

    expect(entry.id).toBe('someone/my-app');
    expect(entry.title).toBe('my-app');
    expect(entry.author).toBe('someone');
    expect(entry.created_utc).toBe(Math.trunc(Date.parse('2026-01-01T10:00:00.000Z') / 1000));
    expect(entry.permalink).toBe('https://github.com/someone/my-app');
    expect(entry.selftext).toContain('Dual screen app for the AYN Thor');
    expect(entry.selftext).toContain('Topics: ayn-thor, android');
    expect(entry.external_url).toBe('https://github.com/someone/my-app');
    expect(entry.flair).toBe('');
    expect(entry.images).toEqual([]);
  });

  it('omits the topics line when the repository has none', () => {
    const entry = repoToReportEntry(repo({ topics: [] }));
    expect(entry.selftext).not.toContain('Topics:');
  });
});

describe('fetchProjects', () => {
  it('merges the queries, de-dupes by full_name and filters by the window', async () => {
    const inWindow = repo({ full_name: 'someone/my-app' });
    const inWindowDuplicate = repo({
      id: 2,
      full_name: 'Someone/My-App',
      name: 'My-App',
    });
    const outOfWindow = repo({
      id: 3,
      full_name: 'other/old-project',
      created_at: '2025-12-01T00:00:00.000Z',
    });

    const projects = await fetchProjects(WINDOW, {
      queries: ['"ayn thor"', 'aynthor'],
      fetchImpl: fetchStub(() =>
        searchBody([inWindow, inWindowDuplicate, outOfWindow]),
      ),
    });

    // The duplicate (case-insensitive) and the out-of-window repos are dropped
    // no matter how many queries matched them.
    expect(projects.map((item) => item.full_name)).toEqual([
      'someone/my-app',
    ]);
  });

  it('sorts the merged repositories by creation time', async () => {
    const later = repo({ full_name: 'a/later', created_at: '2026-01-01T20:00:00.000Z' });
    const earlier = repo({ full_name: 'b/earlier', created_at: '2026-01-01T02:00:00.000Z' });

    const projects = await fetchProjects(WINDOW, {
      queries: ['"ayn thor"'],
      fetchImpl: fetchStub(() => searchBody([later, earlier])),
    });

    expect(projects.map((item) => item.full_name)).toEqual([
      'b/earlier',
      'a/later',
    ]);
  });
});

describe('windowFromLookback', () => {
  it('computes the window from the lookback hours', () => {
    const window = windowFromLookback(24, 1767312000);
    expect(window).toEqual({ after: 1767312000 - 24 * 3600, before: 1767312000 });
  });
});

describe('githubRepoSchema', () => {
  it('parses a repository with defaults for the optional fields', () => {
    const parsed = githubRepoSchema.parse({
      id: '7',
      name: 'app',
      full_name: 'me/app',
      html_url: 'https://github.com/me/app',
      created_at: '2026-01-01T00:00:00Z',
    });
    expect(parsed.stargazers_count).toBe(0);
    expect(parsed.topics).toEqual([]);
    expect(parsed.fork).toBe(false);
    expect(parsed.description).toBeUndefined();
  });
});
