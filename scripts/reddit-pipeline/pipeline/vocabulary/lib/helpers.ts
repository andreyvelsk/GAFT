import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import {
  TAG_VOCABULARY,
  normalizeTag,
  type TagGroup,
} from '../../../../../lib/tags';
import type {
  UpdateTagVocabularyOptions,
  UpdateTagVocabularyResult,
} from './types';

/** Absolute path of the repository-root `lib/tags.ts`. */
const TAGS_PATH = fileURLToPath(
  new URL('../../../../../lib/tags.ts', import.meta.url),
);

/** Keywords that mark a tag as a hardware platform (or its emulator). */
const PLATFORM_KEYWORDS = new Set([
  'nes',
  'snes',
  'n64',
  'gamecube',
  'wii',
  'wii u',
  'switch',
  'gb',
  'gbc',
  'gba',
  'gb advance',
  'ds',
  '3ds',
  '2ds',
  'ps1',
  'ps2',
  'ps3',
  'ps4',
  'ps5',
  'psp',
  'ps vita',
  'xbox',
  'xbox 360',
  'xbox one',
  'xbox series',
  'dreamcast',
  'saturn',
  'sega genesis',
  'mega drive',
  'master system',
  'game gear',
  'atari',
  'atari 2600',
  'zx spectrum',
  'commodore 64',
  'amiga',
  'pc engine',
  'turbografx',
  'neo geo',
  'arcade',
  'pc',
  'android',
  'ios',
  'dolphin',
  'ppsspp',
  'retroarch',
  'mame',
  'flycast',
  'citra',
  'yuzu',
  'melonds',
  'drastic',
]);

/** Keywords that mark a tag as a gameplay genre. */
const GENRE_KEYWORDS = new Set([
  'rpg',
  'jrpg',
  'action rpg',
  'fps',
  'strategy',
  'rts',
  'city builder',
  'platformer',
  'metroidvania',
  'racing',
  'farming',
  'sandbox',
  'survival',
  'horror',
  'survival horror',
  'card game',
  'roguelike',
  'simulation',
  'boomer shooter',
  'souls like',
  'mmo',
  'action adventure',
  'shooter',
  'competitive',
  'fighting',
  'puzzle',
  'adventure',
  'stealth',
  'rhythm',
  'battle royale',
  'tower defense',
  'visual novel',
  'sports',
  'open world',
  'tactics',
  'turn based',
  'hack and slash',
  'bullet hell',
  'party game',
  'dungeon crawler',
  'looter shooter',
  'immersive sim',
  'walking simulator',
  'idle game',
  'gacha',
  'deck builder',
  'auto battler',
]);

/** Keywords that mark a tag as an engineering project type. */
const PROJECT_TYPE_KEYWORDS = new Set([
  'port',
  'recomp',
  'recompilation',
  'decomp',
  'decompilation',
  'mod',
  'launcher',
  'emulator',
  'remake',
  'remaster',
  'fan game',
  'homebrew',
  'engine reimplementation',
  'translation patch',
]);

/** Keywords that mark a tag as a searchable feature of the project. */
const FEATURE_KEYWORDS = new Set([
  'second screen',
  'pip boy',
  'map',
  'maps',
  'hud',
  'touch controls',
  'walkthrough',
  'guides',
  'speedrunning',
  'screenshot',
  'streaming',
  'translation',
  'customization',
  'battery',
  'storage',
  'offline',
  'system utility',
  'dashboard',
  'macros',
  'buttons',
  'window management',
  'notes',
  'timer',
  'pokedex',
  'rom hacks',
  'pda',
  'reader',
  'comics',
  'music',
  'chat',
  'video',
  'twitch',
  'spotify',
  'alerts',
  'gen 1',
  'motion controls',
  'disk usage',
  'ocr',
  'ai',
  'retro',
  'controller',
  'gamepad',
  'itch io',
  'scores',
  'randomizer',
  'cloud saves',
  'achievements',
  'cheats',
  'save editor',
  'backup',
  'sync',
  'widget',
  'overlay',
  'gestures',
  'vibration',
  'gyro',
  'sensors',
  'camera',
  'microphone',
  'bluetooth',
  'wifi',
  'multiplayer',
  'co-op',
  'online',
  'local play',
  'crossplay',
  'leaderboards',
  'replays',
  'recording',
  'screen mirroring',
  'picture in picture',
  'split screen',
  'keyboard',
  'mouse',
  'button remapping',
  'save states',
  'fast forward',
  'rewind',
  'netplay',
]);

/**
 * Guess the tag group of a new tag. A heuristic used when a page introduces a
 * tag that is not yet in `TAG_VOCABULARY`: the entry is added with the guessed
 * group and a human reviews the pull request. Unknown values default to
 * `series` because most new tags are game titles/franchises.
 */
export function guessTagGroup(tag: string): TagGroup {
  const value = normalizeTag(tag);
  if (PLATFORM_KEYWORDS.has(value)) {
    return 'platform';
  }
  if (PROJECT_TYPE_KEYWORDS.has(value)) {
    return 'project-type';
  }
  if (GENRE_KEYWORDS.has(value)) {
    return 'genre';
  }
  if (FEATURE_KEYWORDS.has(value)) {
    return 'feature';
  }
  return 'series';
}

/**
 * Collect the normalized tags that are not yet in `TAG_VOCABULARY`, in first
 * appearance order and without duplicates. Empty values are ignored.
 */
export function collectUnknownTags(tags: readonly string[]): string[] {
  const unknown: string[] = [];
  for (const raw of tags) {
    const tag = normalizeTag(raw);
    if (tag !== '' && !(tag in TAG_VOCABULARY) && !unknown.includes(tag)) {
      unknown.push(tag);
    }
  }
  return unknown;
}

/** Format a tag as an object key following the style of `lib/tags.ts`. */
function formatTagKey(tag: string): string {
  return /^[a-z][a-z0-9]*$/.test(tag) ? tag : `'${tag}'`;
}

/**
 * Add the unknown tags to the `TAG_VOCABULARY` object of `lib/tags.ts` so the
 * content and the vocabulary never drift (the `tags.spec.ts` test enforces
 * this). The group of every new tag is guessed heuristically; a human reviews
 * the pull request. Idempotent: tags already present in the file are skipped.
 */
export function updateTagVocabulary(
  unknownTags: readonly string[],
  options: UpdateTagVocabularyOptions = {},
): UpdateTagVocabularyResult {
  const tagsPath = options.tagsPath ?? TAGS_PATH;
  const read = options.readFile ?? ((path: string): string => readFileSync(path, 'utf8'));
  const write = options.writeFile ?? writeFileSync;

  const source = read(tagsPath);
  const lines = source.split('\n');
  const startIdx = lines.findIndex((line) =>
    line.includes('export const TAG_VOCABULARY'),
  );
  if (startIdx === -1) {
    throw new Error(`TAG_VOCABULARY not found in ${tagsPath}`);
  }
  const endIdx = lines.findIndex(
    (line, index) => index > startIdx && line.trim() === '};',
  );
  if (endIdx === -1) {
    throw new Error(`TAG_VOCABULARY object not closed in ${tagsPath}`);
  }

  // Tags already present in the file (idempotency guard).
  const present = new Set<string>();
  const keyPattern = /^\s*(?:'([^']+)'|([a-z0-9]+))\s*:/;
  for (const line of lines.slice(startIdx, endIdx)) {
    const match = keyPattern.exec(line);
    if (match !== null) {
      const key = match[1] ?? match[2];
      if (key !== undefined) {
        present.add(key);
      }
    }
  }

  const added: string[] = [];
  const entries: string[] = [];
  for (const raw of unknownTags) {
    const tag = normalizeTag(raw);
    if (tag === '' || present.has(tag)) {
      continue;
    }
    present.add(tag);
    added.push(tag);
    entries.push(`  ${formatTagKey(tag)}: '${guessTagGroup(tag)}',`);
  }
  if (added.length === 0) {
    return { added };
  }

  const comment = '  // auto-added by the reddit pipeline';
  const hasComment = lines
    .slice(startIdx, endIdx)
    .some((line) => line.trim() === comment.trim());
  const insert = [...(hasComment ? [] : [comment]), ...entries];
  lines.splice(endIdx, 0, ...insert);
  write(tagsPath, lines.join('\n'));
  return { added };
}
