import type { LanguageModel } from 'ai';
import { describe, expect, it } from 'vitest';

import { createProvider } from '../../../engines/generation/lib/helpers';
import type {
  GenerateObjectLike,
  GenerateObjectOptions,
  GenerateObjectResultLike,
} from '../../../engines/generation/lib/types';
import type { GitHubSearchItem } from '../../../github/client';
import type { ReportEntry } from '../../../shared/lib/types';
import {
  ARBITER_SYSTEM_PROMPT,
  buildArbiterPrompt,
  extractRepoLinks,
  linkSignals,
  needsArbitration,
  parseGithubUrl,
  scoreCandidate,
  selectRepository,
  type RepoCandidate,
  type RepoLinkMeta,
} from '../index';

/** Build a report entry from a base payload plus overrides. */
function makeEntry(overrides: Partial<ReportEntry> = {}): ReportEntry {
  return {
    id: 'abc123',
    title: 'NFL 2K5 DS',
    author: 'joshikus',
    created_utc: 1700000000,
    permalink: 'https://www.reddit.com/r/AynThor/comments/abc123/',
    selftext: '',
    external_url: '',
    flair: '',
    images: [],
    ...overrides,
  };
}

/** Build a minimal search item with overrides. */
function searchItem(overrides: Partial<GitHubSearchItem> = {}): GitHubSearchItem {
  return {
    full_name: 'owner/repo',
    name: 'repo',
    owner: { login: 'owner' },
    html_url: 'https://github.com/owner/repo',
    description: null,
    stargazers_count: 0,
    default_branch: 'main',
    ...overrides,
  };
}

/** Build a real (but never-called) language model for the injected generator. */
function testModel(): LanguageModel {
  return createProvider({ apiKey: 'test-key' })('test/model');
}

/** A generator plus the options it recorded, in call order. */
interface RecordingGenerator {
  generate: GenerateObjectLike;
  calls: GenerateObjectOptions[];
}

/** Build a generator that records its calls and delegates to `handler`. */
function recordingGenerator(
  handler: (
    options: GenerateObjectOptions,
    index: number,
  ) => Promise<GenerateObjectResultLike>,
): RecordingGenerator {
  const calls: GenerateObjectOptions[] = [];
  const generate: GenerateObjectLike = (options) => {
    calls.push(options);
    return handler(options, calls.length - 1);
  };
  return { generate, calls };
}

/** A generator that always resolves with the given raw object. */
function staticGenerator(object: unknown): RecordingGenerator {
  return recordingGenerator(() => Promise.resolve({ object }));
}

/** Extract the URL from any accepted fetch input without assertions. */
function inputUrl(input: string | URL | Request): string {
  if (typeof input === 'string') {
    return input;
  }
  if (input instanceof URL) {
    return input.href;
  }
  return input.url;
}

/** Build a fetch implementation that records calls and delegates to `handler`. */
function createFetch(
  handler: (url: string) => Promise<Response>,
): typeof fetch {
  return async (input) => await handler(inputUrl(input));
}

/** Build a JSON `Response` for the mocked `fetch`. */
function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

/** Build a plain-text `Response` for the mocked `fetch`. */
function textResponse(body: string, status = 200): Response {
  return new Response(body, { status });
}

/** The NFL 2K5 DS post body with its nine GitHub links. */
const NFL_SELFTEXT = [
  'After working on [RetroDS](https://github.com/iosue-iulianus/retro-ds) and getting a handle on Android dual-screen, I wanted to take a break and work on my favorite game of all time: NFL 2K5!',
  '',
  'Unlike RetroDS, where every game already had a decompilation, this took a lot of reverse-engineering.',
  '',
  'Still polishing a few things, and huge credit to [rfandango](https://github.com/rfandango) for [hakuX](https://github.com/rfandango/hakuX), as well as the [xemu](https://github.com/xemu-project/xemu) and [FEX](https://github.com/FEX-Emu/FEX) teams, for doing all the heavy lifting! I\'ve sent back a fix: [hakuX#50](https://github.com/rfandango/hakuX/pull/50).',
  '',
  'The reverse-engineering also leaned on the 2K community\'s own work: cruuz\'s [2K Football Mod Tools](https://github.com/cruuz/2k-football-mod-tools), BAD-AL\'s [NFL2K5Tool](https://github.com/BAD-AL/NFL2K5Tool), and portare-ch\'s [hakuX-lr](https://github.com/portare-ch/hakuX-lr).',
  '',
  '**Test build:** [hakuX DS dev-1](https://github.com/iosue-iulianus/hakux-ds/releases/tag/dev-1). It installs alongside your regular hakuX without touching it.',
].join('\n');

/** Repo payloads keyed by full name, used by the mocked fetch. */
const NFL_REPOS: Record<string, GitHubSearchItem> = {
  'iosue-iulianus/retro-ds': searchItem({
    full_name: 'iosue-iulianus/retro-ds',
    name: 'retro-ds',
    owner: { login: 'iosue-iulianus' },
    html_url: 'https://github.com/iosue-iulianus/retro-ds',
    description:
      'Your favourite classics, with the second screen they never had: dual-screen Android handhelds.',
  }),
  'rfandango/hakuX': searchItem({
    full_name: 'rfandango/hakuX',
    name: 'hakuX',
    owner: { login: 'rfandango' },
    html_url: 'https://github.com/rfandango/hakuX',
    description: 'Xbox emulator for Android.',
  }),
  'xemu-project/xemu': searchItem({
    full_name: 'xemu-project/xemu',
    name: 'xemu',
    owner: { login: 'xemu-project' },
    html_url: 'https://github.com/xemu-project/xemu',
    description: 'Original Xbox emulator.',
  }),
  'FEX-Emu/FEX': searchItem({
    full_name: 'FEX-Emu/FEX',
    name: 'FEX',
    owner: { login: 'FEX-Emu' },
    html_url: 'https://github.com/FEX-Emu/FEX',
    description: 'Fast x86 emulation.',
  }),
  'cruuz/2k-football-mod-tools': searchItem({
    full_name: 'cruuz/2k-football-mod-tools',
    name: '2k-football-mod-tools',
    owner: { login: 'cruuz' },
    html_url: 'https://github.com/cruuz/2k-football-mod-tools',
    description: '2K Football mod tools.',
  }),
  'BAD-AL/NFL2K5Tool': searchItem({
    full_name: 'BAD-AL/NFL2K5Tool',
    name: 'NFL2K5Tool',
    owner: { login: 'BAD-AL' },
    html_url: 'https://github.com/BAD-AL/NFL2K5Tool',
    description: 'NFL 2K5 tool.',
  }),
  'portare-ch/hakuX-lr': searchItem({
    full_name: 'portare-ch/hakuX-lr',
    name: 'hakuX-lr',
    owner: { login: 'portare-ch' },
    html_url: 'https://github.com/portare-ch/hakuX-lr',
    description: 'libretro port of hakuX.',
  }),
  'iosue-iulianus/hakux-ds': searchItem({
    full_name: 'iosue-iulianus/hakux-ds',
    name: 'hakux-ds',
    owner: { login: 'iosue-iulianus' },
    html_url: 'https://github.com/iosue-iulianus/hakux-ds',
    description: 'xbox emulator for Android',
  }),
};

/** READMEs keyed by full name, used by the mocked fetch. */
const NFL_READMES: Record<string, string> = {
  'iosue-iulianus/retro-ds':
    '# RetroDS\n\nClassics with the second screen they never had. Dual-screen Android handhelds.',
  'rfandango/hakuX': '# hakuX\n\nXbox emulator.',
  'xemu-project/xemu': '# xemu\n\nOriginal Xbox emulator.',
  'FEX-Emu/FEX': '# FEX\n\nFast x86 emulation.',
  'cruuz/2k-football-mod-tools': '# 2K Football Mod Tools\n\nMod tools.',
  'BAD-AL/NFL2K5Tool': '# NFL2K5Tool\n\nTool.',
  'portare-ch/hakuX-lr': '# hakuX-lr\n\nlibretro port.',
  'iosue-iulianus/hakux-ds':
    '# hakuX DS\n\nDual-screen fork for the AYN Thor. Top screen and bottom screen.',
};

/** Build a fetch that serves the NFL repos and their READMEs. */
function nflFetch(): typeof fetch {
  return createFetch((url) => {
    if (url.endsWith('/readme')) {
      const fullName = url
        .replace('https://api.github.com/repos/', '')
        .replace('/readme', '');
      const readme = NFL_READMES[fullName];
      return Promise.resolve(
        readme === undefined ? textResponse('', 404) : textResponse(readme),
      );
    }
    const fullName = url.replace('https://api.github.com/repos/', '');
    const item = NFL_REPOS[fullName];
    return Promise.resolve(
      item === undefined ? jsonResponse({}, 404) : jsonResponse(item),
    );
  });
}

describe('parseGithubUrl', () => {
  it('extracts owner, repo and path', () => {
    expect(
      parseGithubUrl('https://github.com/iosue-iulianus/hakux-ds/releases/tag/dev-1'),
    ).toEqual({
      owner: 'iosue-iulianus',
      repo: 'hakux-ds',
      path: '/releases/tag/dev-1',
    });
  });

  it('returns an empty path for a repository root', () => {
    expect(parseGithubUrl('https://github.com/iosue-iulianus/retro-ds')).toEqual({
      owner: 'iosue-iulianus',
      repo: 'retro-ds',
      path: '',
    });
  });

  it('returns null for a non-GitHub URL', () => {
    expect(parseGithubUrl('https://example.com/user/repo')).toBeNull();
  });
});

describe('extractRepoLinks', () => {
  it('keeps the path, label and context of every GitHub link', () => {
    const links = extractRepoLinks(makeEntry({ selftext: NFL_SELFTEXT }));

    const hakux = links.find((link) => link.url.includes('hakux-ds'));
    expect(hakux?.path).toBe('/releases/tag/dev-1');
    expect(hakux?.label).toBe('hakuX DS dev-1');
    expect(hakux?.context).toContain('Test build');

    const retro = links.find((link) => link.url.includes('retro-ds'));
    expect(retro?.path).toBe('');
    expect(retro?.label).toBe('RetroDS');
    expect(retro?.context).toContain('After working on');
  });

  it('de-duplicates links by URL', () => {
    const links = extractRepoLinks(
      makeEntry({ selftext: `${NFL_SELFTEXT}\n\nAgain: ${NFL_SELFTEXT}` }),
    );
    const urls = links.map((link) => link.url);
    expect(new Set(urls).size).toBe(urls.length);
  });
});

describe('linkSignals', () => {
  it('flags a release path and a download label/context', () => {
    const link: RepoLinkMeta = {
      url: 'https://github.com/a/b/releases/tag/v1',
      path: '/releases/tag/v1',
      label: 'Test build',
      context: 'Download the test build here.',
      order: 0,
    };
    const signals = linkSignals(link);
    expect(signals.releasePath).toBe(true);
    expect(signals.buildLabel).toBe(true);
    expect(signals.buildContext).toBe(true);
    expect(signals.attributionContext).toBe(false);
  });

  it('flags an attribution context', () => {
    const link: RepoLinkMeta = {
      url: 'https://github.com/a/b',
      path: '',
      label: 'hakuX',
      context: 'huge credit to the team for doing all the heavy lifting',
      order: 0,
    };
    expect(linkSignals(link).attributionContext).toBe(true);
  });
});

describe('scoreCandidate', () => {
  it('scores a release link far above a plain attribution link', () => {
    const release = scoreCandidate(
      {
        owner: 'iosue-iulianus',
        repo: 'hakux-ds',
        fullName: 'iosue-iulianus/hakux-ds',
        htmlUrl: 'https://github.com/iosue-iulianus/hakux-ds',
        description: 'xbox emulator for Android',
        stars: 0,
        defaultBranch: 'main',
      },
      {
        url: 'https://github.com/iosue-iulianus/hakux-ds/releases/tag/dev-1',
        path: '/releases/tag/dev-1',
        label: 'hakuX DS dev-1',
        context: 'Test build: hakuX DS dev-1',
        order: 8,
      },
      '# hakuX DS\n\nDual-screen fork for the AYN Thor.',
      'NFL 2K5 DS',
    );

    const attribution = scoreCandidate(
      {
        owner: 'rfandango',
        repo: 'hakuX',
        fullName: 'rfandango/hakuX',
        htmlUrl: 'https://github.com/rfandango/hakuX',
        description: 'Xbox emulator for Android.',
        stars: 0,
        defaultBranch: 'main',
      },
      {
        url: 'https://github.com/rfandango/hakuX',
        path: '',
        label: 'hakuX',
        context: 'huge credit to rfandango for hakuX, doing all the heavy lifting',
        order: 1,
      },
      '# hakuX\n\nXbox emulator.',
      'NFL 2K5 DS',
    );

    expect(release.score).toBeGreaterThan(attribution.score);
    expect(release.reasons).toContain('release link path');
    expect(attribution.reasons).toContain('attribution context');
  });
});

describe('needsArbitration', () => {
  function candidate(score: number, order: number): RepoCandidate {
    return {
      repo: {
        owner: 'o',
        repo: `r${order}`,
        fullName: `o/r${order}`,
        htmlUrl: `https://github.com/o/r${order}`,
        description: '',
        stars: 0,
        defaultBranch: 'main',
      },
      link: {
        url: `https://github.com/o/r${order}`,
        path: '',
        label: '',
        context: '',
        order,
      },
      score,
      reasons: [],
      readme: null,
    };
  }

  it('returns false for a single candidate', () => {
    expect(needsArbitration([candidate(10, 0)])).toBe(false);
  });

  it('returns false when the top-2 gap exceeds the threshold', () => {
    expect(needsArbitration([candidate(50, 0), candidate(10, 1)], 10)).toBe(false);
  });

  it('returns true when the top-2 gap is within the threshold', () => {
    expect(needsArbitration([candidate(12, 0), candidate(10, 1)], 10)).toBe(true);
  });

  it('returns true when the best candidate has no signals', () => {
    expect(needsArbitration([candidate(0, 0), candidate(-5, 1)], 10)).toBe(true);
  });
});

describe('selectRepository', () => {
  it('selects the release-linked repository over attribution links (NFL 2K5 DS)', async () => {
    const result = await selectRepository(
      makeEntry({ selftext: NFL_SELFTEXT }),
      { repoOptions: { fetchImpl: nflFetch() } },
    );

    expect(result.repo?.fullName).toBe('iosue-iulianus/hakux-ds');
    expect(result.arbitration).toBe('none');
    expect(result.readme).toContain('Dual-screen');
    // The candidates keep the original link order.
    expect(result.candidates[0]?.fullName).toBe('iosue-iulianus/retro-ds');
  });

  it('does not call the arbiter when the deterministic winner is obvious', async () => {
    let arbiterCalled = false;
    const generate: GenerateObjectLike = () => {
      arbiterCalled = true;
      return Promise.reject(new Error('arbiter should not be called'));
    };

    const result = await selectRepository(
      makeEntry({ selftext: NFL_SELFTEXT }),
      {
        repoOptions: { fetchImpl: nflFetch() },
        generate,
        model: testModel(),
      },
    );

    expect(result.repo?.fullName).toBe('iosue-iulianus/hakux-ds');
    expect(arbiterCalled).toBe(false);
  });

  it('calls the LLM arbiter when candidates are close and uses its choice', async () => {
    const selftext = [
      '[Project A](https://github.com/ownera/project-a)',
      '[Project B](https://github.com/ownerb/project-b)',
    ].join('\n');
    const fetchImpl = createFetch((url) => {
      if (url.endsWith('/readme')) {
        return Promise.resolve(textResponse('# x\n\nDual screen.'));
      }
      const fullName = url.replace('https://api.github.com/repos/', '');
      return Promise.resolve(
        jsonResponse(
          searchItem({
            full_name: fullName,
            name: fullName.split('/')[1] ?? 'repo',
            owner: { login: fullName.split('/')[0] ?? 'owner' },
            html_url: `https://github.com/${fullName}`,
            description: 'Dual screen app',
          }),
        ),
      );
    });
    const { generate, calls } = staticGenerator({
      choice: 'ownerb/project-b',
      confidence: 0.9,
    });

    const result = await selectRepository(
      makeEntry({ selftext, title: 'Two projects' }),
      {
        repoOptions: { fetchImpl },
        generate,
        model: testModel(),
      },
    );

    expect(result.arbitration).toBe('llm');
    expect(result.repo?.fullName).toBe('ownerb/project-b');
    expect(calls.length).toBeGreaterThanOrEqual(1);
  });

  it('returns an empty result when no repository is found', async () => {
    const fetchImpl = createFetch(() => Promise.resolve(jsonResponse({}, 404)));

    const result = await selectRepository(
      makeEntry({ selftext: 'No links here.' }),
      { repoOptions: { fetchImpl } },
    );

    expect(result.repo).toBeNull();
    expect(result.candidates).toEqual([]);
  });
});

describe('buildArbiterPrompt', () => {
  it('includes the post and the candidate hints', () => {
    const entry = makeEntry({
      selftext: 'Test build: [hakuX DS](https://github.com/a/hakux-ds)',
    });
    const candidates: RepoCandidate[] = [
      {
        repo: {
          owner: 'a',
          repo: 'hakux-ds',
          fullName: 'a/hakux-ds',
          htmlUrl: 'https://github.com/a/hakux-ds',
          description: 'xbox emulator',
          stars: 0,
          defaultBranch: 'main',
        },
        link: {
          url: 'https://github.com/a/hakux-ds',
          path: '',
          label: 'hakuX DS',
          context: 'Test build: hakuX DS',
          order: 0,
        },
        score: 40,
        reasons: ['release link path'],
        readme: null,
      },
    ];

    const prompt = buildArbiterPrompt(entry, candidates);
    expect(prompt).toContain('a/hakux-ds');
    expect(prompt).toContain('release link path');
    expect(ARBITER_SYSTEM_PROMPT).toContain('__none__');
  });
});