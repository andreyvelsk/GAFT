/**
 * Single source of truth for page tags.
 *
 * Both the Nuxt app (composables, components, pages) and the Reddit pipeline
 * (`scripts/reddit-pipeline`) import this module, so the vocabulary can never
 * drift between the content, the agents and the UI.
 *
 * Tag format rules (see `plans/tags-proposal.md`):
 *
 * - Values are lowercase and may contain single spaces (`the elder scrolls`).
 * - Kebab-case is banned: `the-elder-scrolls` → `the elder scrolls`.
 * - A tag never duplicates the `category` field (`game`, `app`, `companion`,
 *   `emulator`, `tool` are categories, not tags).
 * - At most 5 tags per page.
 *
 * Unknown-but-valid tags are legal in content and are folded into this
 * vocabulary over time (the Reddit pipeline may propose new tags; the
 * `tags.spec.ts` test fails until they are added here).
 */

/**
 * Ordered, human-readable tag groups.
 *
 * - `series` — game franchise / series (the main grouping & recommendations
 *   driver), including specific game titles that are sub-groups of a series.
 * - `platform` — original hardware/console (or the emulator standing in for
 *   it, e.g. `dolphin`).
 * - `genre` — gameplay genre.
 * - `project-type` — engineering kind of the project (`port`, `recomp`,
 *   `mod`, `launcher`). Never a category duplicate.
 * - `feature` — searchable capability of the project.
 */
export const TAG_GROUPS = [
  'series',
  'platform',
  'genre',
  'project-type',
  'feature',
] as const;
export type TagGroup = (typeof TAG_GROUPS)[number];

/**
 * Key-value vocabulary. Keys are exact tag values (lowercase, spaces allowed).
 * `isKnownTag` checks membership; unknown tags are legal in content and are
 * folded into the vocabulary over time (see the pipeline section of the
 * proposal).
 */
export const TAG_VOCABULARY: Record<string, TagGroup> = {
  // series
  'the elder scrolls': 'series',
  'final fantasy': 'series',
  zelda: 'series',
  pokemon: 'series',
  fallout: 'series',
  gta: 'series',
  'world of warcraft': 'series',
  'command and conquer': 'series',
  diablo: 'series',
  'hollow knight': 'series',
  metroid: 'series',
  'stardew valley': 'series',
  'dragon ball z': 'series',
  'resident evil': 'series',
  'ratchet and clank': 'series',
  'crash bandicoot': 'series',
  'age of empires': 'series',
  'half life': 'series',
  'project zomboid': 'series',
  'monster hunter': 'series',
  digimon: 'series',
  'goldeneye 007': 'series',
  'harvest moon': 'series',
  'heroes of might and magic': 'series',
  'banjo kazooie': 'series',
  'donkey kong': 'series',
  'chrono trigger': 'series',
  civilization: 'series',
  'theme hospital': 'series',
  'caesar iii': 'series',
  minecraft: 'series',
  terraria: 'series',
  doom: 'series',
  selaco: 'series',
  balatro: 'series',
  bloodborne: 'series',
  sephiria: 'series',
  tomba: 'series',
  kknd: 'series',
  walkthor: 'series',
  fusionfall: 'series',
  pt: 'series',
  'silent hill': 'series',
  zeewolf: 'series',
  'dragon age': 'series',
  'rpg maker': 'series',
  'dark souls': 'series',
  motherload: 'series',
  'faster than light': 'series',
  'fight night': 'series',
  'tactics ogre': 'series',
  ff8: 'series',
  'paper mario': 'series',
  'slay the spire': 'series',
  // specific game titles (sub-groups of a series)
  skyrim: 'series',
  morrowind: 'series',
  ff7: 'series',
  ff9: 'series',
  ff12: 'series',
  'san andreas': 'series',
  'new vegas': 'series',
  'red alert': 'series',
  generals: 'series',
  silksong: 'series',
  'tears of the kingdom': 'series',
  'wind waker': 'series',
  'minish cap': 'series',
  'a link to the past': 'series',
  openmw: 'series',
  // platforms
  dreamcast: 'platform',
  ps3: 'platform',
  n64: 'platform',
  snes: 'platform',
  gba: 'platform',
  gbc: 'platform',
  gb: 'platform',
  ds: 'platform',
  ps1: 'platform',
  ps2: 'platform',
  psp: 'platform',
  gamecube: 'platform',
  wii: 'platform',
  'wii u': 'platform',
  switch: 'platform',
  'zx spectrum': 'platform',
  pc: 'platform',
  android: 'platform',
  dolphin: 'platform',
  // genres
  rpg: 'genre',
  jrpg: 'genre',
  'action rpg': 'genre',
  fps: 'genre',
  strategy: 'genre',
  rts: 'genre',
  'city builder': 'genre',
  platformer: 'genre',
  metroidvania: 'genre',
  racing: 'genre',
  farming: 'genre',
  sandbox: 'genre',
  survival: 'genre',
  horror: 'genre',
  'survival horror': 'genre',
  'card game': 'genre',
  roguelike: 'genre',
  simulation: 'genre',
  'boomer shooter': 'genre',
  'souls like': 'genre',
  mmo: 'genre',
  'action adventure': 'genre',
  shooter: 'genre',
  competitive: 'genre',
  fighting: 'genre',
  // project type (no category duplicates!)
  port: 'project-type',
  recomp: 'project-type',
  mod: 'project-type',
  launcher: 'project-type',
  // features
  'pip boy': 'feature',
  map: 'feature',
  maps: 'feature',
  hud: 'feature',
  'touch controls': 'feature',
  walkthrough: 'feature',
  guides: 'feature',
  speedrunning: 'feature',
  screenshot: 'feature',
  streaming: 'feature',
  translation: 'feature',
  customization: 'feature',
  battery: 'feature',
  storage: 'feature',
  offline: 'feature',
  'system utility': 'feature',
  dashboard: 'feature',
  macros: 'feature',
  buttons: 'feature',
  'window management': 'feature',
  notes: 'feature',
  timer: 'feature',
  pokedex: 'feature',
  'rom hacks': 'feature',
  pda: 'feature',
  reader: 'feature',
  comics: 'feature',
  music: 'feature',
  chat: 'feature',
  video: 'feature',
  twitch: 'feature',
  spotify: 'feature',
  alerts: 'feature',
  'gen 1': 'feature',
  'motion controls': 'feature',
  'disk usage': 'feature',
  ocr: 'feature',
  ai: 'feature',
  retro: 'feature',
  controller: 'feature',
  gamepad: 'feature',
  'itch io': 'feature',
  sports: 'feature',
  scores: 'feature',
  randomizer: 'feature',
  online: 'feature',
  // auto-added by the reddit pipeline
  shortcuts: 'feature',
  xbox: 'platform',
  'nfl 2k5': 'series',
  'dual screen': 'series',
  steam: 'series',
  'tomb raider': 'series',
  'might and magic': 'series',
  'gears of war': 'series',
  'xbox 360': 'platform',
  achievements: 'feature',
};

/** All currently-known tag values. */
export const ALL_TAGS = Object.keys(TAG_VOCABULARY);

/** Is the tag already registered in the vocabulary? */
export const isKnownTag = (tag: string): boolean => tag in TAG_VOCABULARY;

/**
 * Normalize a raw tag to the canonical shape: lowercase, single spaces.
 * Used by the app and by the pipeline before validation.
 */
export function normalizeTag(tag: string): string {
  return tag.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * Human-readable prompt fragment listing the tag vocabulary for agents,
 * derived from the single source of truth.
 */
export const TAG_PROMPT_GUIDE = ALL_TAGS.map(
  (tag) => `  - "${tag}" (${TAG_VOCABULARY[tag]})`,
).join('\n');
