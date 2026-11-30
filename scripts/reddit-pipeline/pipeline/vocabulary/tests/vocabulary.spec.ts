import { describe, expect, it } from 'vitest';

import {
  collectUnknownTags,
  guessTagGroup,
  updateTagVocabulary,
} from '../index';

/** Minimal `lib/tags.ts`-shaped fixture used by the file-update tests. */
const FIXTURE = `export const TAG_VOCABULARY: Record<string, TagGroup> = {
  zelda: 'series',
  n64: 'platform',
  rpg: 'genre',
  port: 'project-type',
  map: 'feature',
};
`;

describe('collectUnknownTags', () => {
  it('returns only tags missing from the vocabulary, normalized and deduped', () => {
    expect(
      collectUnknownTags(['zelda', '  New   Game ', 'new game', 'puzzle', '']),
    ).toEqual(['new game', 'puzzle']);
  });

  it('returns an empty array when every tag is known', () => {
    expect(collectUnknownTags(['zelda', 'n64', 'rpg'])).toEqual([]);
  });
});

describe('guessTagGroup', () => {
  it('classifies platforms', () => {
    expect(guessTagGroup('3ds')).toBe('platform');
    expect(guessTagGroup('xbox')).toBe('platform');
  });

  it('classifies genres', () => {
    expect(guessTagGroup('puzzle')).toBe('genre');
    expect(guessTagGroup('stealth')).toBe('genre');
  });

  it('classifies project types', () => {
    expect(guessTagGroup('remake')).toBe('project-type');
  });

  it('classifies features', () => {
    expect(guessTagGroup('cloud saves')).toBe('feature');
    expect(guessTagGroup('achievements')).toBe('feature');
  });

  it('defaults to series for game titles', () => {
    expect(guessTagGroup('some new game')).toBe('series');
  });
});

describe('updateTagVocabulary', () => {
  it('adds unknown tags with a guessed group before the closing brace', () => {
    let source = FIXTURE;
    const result = updateTagVocabulary(['new game', 'puzzle', 'zelda'], {
      readFile: () => source,
      writeFile: (_path, content) => {
        source = content;
      },
    });

    expect(result.added).toEqual(['new game', 'puzzle']);
    expect(source).toContain("  'new game': 'series',");
    expect(source).toContain("  puzzle: 'genre',");
    expect(source).toContain('  // auto-added by the reddit pipeline');
    // `zelda` was already present and is not duplicated.
    expect(source.match(/zelda/g)).toHaveLength(1);
  });

  it('is idempotent: a second run adds nothing', () => {
    let source = FIXTURE;
    const options = {
      readFile: (): string => source,
      writeFile: (_path: string, content: string): void => {
        source = content;
      },
    };

    updateTagVocabulary(['new game'], options);
    const second = updateTagVocabulary(['new game'], options);

    expect(second.added).toEqual([]);
    expect(source.match(/new game/g)).toHaveLength(1);
  });

  it('throws when TAG_VOCABULARY is missing', () => {
    expect(() =>
      updateTagVocabulary(['new game'], {
        readFile: () => 'export const OTHER = 1;\n',
        writeFile: () => undefined,
      }),
    ).toThrow(/TAG_VOCABULARY not found/);
  });
});
