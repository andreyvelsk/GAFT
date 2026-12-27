import { describe, expect, it } from 'vitest';

import type { RawGithubRepo } from '../../../../github/discover';
import { runFetchStage } from '../index';

/** Fixed reference time used to keep the window deterministic. */
const NOW = new Date('2026-01-01T12:00:00.000Z');

/** Build a repository with sensible defaults plus overrides. */
function repo(overrides: Partial<RawGithubRepo> = {}): RawGithubRepo {
  return {
    id: 1,
    name: 'my-app',
    full_name: 'someone/my-app',
    description: 'Dual screen app for the AYN Thor',
    html_url: 'https://github.com/someone/my-app',
    created_at: '2026-01-01T10:00:00.000Z',
    pushed_at: null,
    stargazers_count: 0,
    topics: [],
    fork: false,
    archived: false,
    owner: { login: 'someone' },
    ...overrides,
  };
}

describe('runFetchStage', () => {
  it('computes the window from the lookback hours', async () => {
    const result = await runFetchStage({
      lookbackHours: 24,
      now: NOW,
      fetchProjects: () => Promise.resolve([]),
    });

    const before = Math.floor(NOW.getTime() / 1000);
    expect(result.window).toEqual({ after: before - 24 * 3600, before });
  });

  it('normalizes the discovered repositories into entries', async () => {
    const result = await runFetchStage({
      now: NOW,
      minStars: 0,
      fetchProjects: () =>
        Promise.resolve([repo(), repo({ full_name: 'other/x' })]),
    });

    expect(result.fetched).toBe(2);
    expect(result.entries.map((entry) => entry.id)).toEqual([
      'someone/my-app',
      'other/x',
    ]);
    expect(result.dropped).toEqual([]);
  });

  it('drops the repositories below the star threshold', async () => {
    const result = await runFetchStage({
      now: NOW,
      minStars: 10,
      fetchProjects: () =>
        Promise.resolve([
          repo({ full_name: 'a/popular', stargazers_count: 42 }),
          repo({ full_name: 'b/quiet', stargazers_count: 3 }),
        ]),
    });

    expect(result.entries.map((entry) => entry.id)).toEqual(['a/popular']);
    expect(result.dropped).toHaveLength(1);
    expect(result.dropped[0]?.entry.id).toBe('b/quiet');
    expect(result.dropped[0]?.reason).toBe('prefilter: 3 stars < 10');
  });

  it('keeps the boundary repository with exactly the minimum stars', async () => {
    const result = await runFetchStage({
      now: NOW,
      minStars: 10,
      fetchProjects: () =>
        Promise.resolve([repo({ full_name: 'a/boundary', stargazers_count: 10 })]),
    });

    expect(result.entries.map((entry) => entry.id)).toEqual(['a/boundary']);
    expect(result.dropped).toEqual([]);
  });

  it('disables the prefilter when minStars is zero', async () => {
    const result = await runFetchStage({
      now: NOW,
      minStars: 0,
      fetchProjects: () =>
        Promise.resolve([repo({ full_name: 'a/quiet', stargazers_count: 0 })]),
    });

    expect(result.entries.map((entry) => entry.id)).toEqual(['a/quiet']);
    expect(result.dropped).toEqual([]);
  });

  it('applies the maxProjects limit and reports the overflow as dropped', async () => {
    const result = await runFetchStage({
      now: NOW,
      minStars: 0,
      maxProjects: 1,
      fetchProjects: () =>
        Promise.resolve([
          repo({ full_name: 'a/one' }),
          repo({ full_name: 'b/two' }),
          repo({ full_name: 'c/three' }),
        ]),
    });

    expect(result.entries.map((entry) => entry.id)).toEqual(['a/one']);
    expect(result.dropped.map((drop) => drop.entry.id)).toEqual([
      'b/two',
      'c/three',
    ]);
    expect(result.dropped[0]?.reason).toBe('fetch: max-projects limit');
  });

  it('keeps every project when maxProjects is zero', async () => {
    const result = await runFetchStage({
      now: NOW,
      minStars: 0,
      maxProjects: 0,
      fetchProjects: () =>
        Promise.resolve([repo({ full_name: 'a/one' }), repo({ full_name: 'b/two' })]),
    });

    expect(result.entries).toHaveLength(2);
    expect(result.dropped).toHaveLength(0);
  });

  it('fetches the approve references directly and records failures', async () => {
    const result = await runFetchStage({
      now: NOW,
      repoRefs: [
        { owner: 'someone', repo: 'my-app' },
        { owner: 'missing', repo: 'repo' },
      ],
      fetchProjectByRef: (ref) =>
        ref.owner === 'missing' ? Promise.resolve(null) : Promise.resolve(repo()),
    });

    expect(result.entries.map((entry) => entry.id)).toEqual([
      'someone/my-app',
    ]);
    expect(result.errors).toEqual([
      { id: 'missing/repo', message: 'repository not found' },
    ]);
  });

  it('propagates a fetch error of a single reference', async () => {
    const result = await runFetchStage({
      now: NOW,
      repoRefs: [{ owner: 'boom', repo: 'repo' }],
      fetchProjectByRef: () => Promise.reject(new Error('network down')),
    });

    expect(result.entries).toEqual([]);
    expect(result.errors).toEqual([
      { id: 'boom/repo', message: 'network down' },
    ]);
  });
});
