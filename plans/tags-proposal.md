# Tags Proposal — Games & Apps for AYN Thor

> **Revision 2** — tag format changed to spaces (`the elder scrolls`), category-duplicate
> tags removed, pipeline may propose new tags.

## Goal

Add a `tags` system to every project page in `content/` to:

- Make search results more precise (search already covers `tags` in [`useArticles.ts`](../../composables/useArticles.ts:100)).
- Group projects by game series (`the elder scrolls`, `final fantasy`, `zelda`, `pokemon`, ...).
- Power a "similar projects" / recommendations block (pages sharing a series/platform/genre tag).
- Give the Reddit pipeline a single source of truth (`lib/tags.ts`) so the create/update agents assign the same vocabulary the site uses — **and may extend it with new tags when the content requires it**.

---

## 1. Tag format rules

1. **kebab-case is banned — use spaces**: `the-elder-scrolls` → `the elder scrolls`, `final-fantasy` → `final fantasy`, `wii-u` → `wii u`.
2. **No duplication with `category`**: if a tag value equals (or is an alias of) a category (`game`, `app`, `companion`, `emulator`, `tool`), it must not appear in `tags`. Remove `companion-app`, `emulator`, `tool`, `app` tag values.
3. **Lowercase**, max **5 tags** per page, no punctuation besides spaces.
4. Single-word tokens (`n64`, `psp`, `gba`, `ds`, `pc`, `snes`, `zelda`, `pokemon`) stay as-is.

---

## 2. Current state

Only **6** of ~104 content pages have a `tags` field today. All of them have already been
converted to the new rules (spaces, no category duplicates, no hyphens):

| Page | Before | After (converted ✅) |
|------|--------|----------------------|
| `content/chronoduo/index.md` | `chrono-trigger`, `dual-screen`, `companion` | `chrono trigger`, `jrpg`, `second screen` |
| `content/dualscreendex/index.md` | `pokemon`, `pokedex`, `map`, `dual-screen` | `pokemon`, `pokedex`, `map` |
| `content/gba-ds/index.md` | `gba`, `emulator`, `dual-screen` | `gba`, `second screen` |
| `content/multishot/index.md` | `screenshot`, `dual-screen`, `open-source` | `screenshot`, `second screen` |
| `content/thor-speedrunsplits/index.md` | `speedrunning`, `games`, `companion` | `speedrunning`, `timer` |
| `content/how-to/index.md` | `tag1`, `tag2` (template example) | `zelda`, `map`, `second screen` |

Everything else (98+ pages) has **no tags** yet — they get tags per the summary table in section 4.

The app already supports tags:

```ts
// composables/useArticles.ts
export interface Article {
  ...
  tags?: string[]
}
```

Search (`filterArticles`) checks `article.tags?.some(...)` with `toLowerCase()` + `includes()`, so **space-separated tag values keep searching fully functional**.

The pipeline does **not** know about tags yet: [`pageFrontmatterSchema`](../../scripts/reddit-pipeline/content/template/lib/types.ts:105) has no `tags` field and the agents' prompts have no tag vocabulary.

---

## 3. Proposed tag taxonomy (space format)

Tags are lowercase, may contain single spaces, max 5 per page. They never duplicate the `category` field.

### 3.1 Series (franchise) tags — main grouping & recommendations driver

| Tag | Meaning | Pages |
|-----|---------|-------|
| `the elder scrolls` | Any TES game | morrowind, skyrim, skyrimse-dualscreen |
| `final fantasy` | Any Final Fantasy | ff7recomp, ff9recomp, thor-ffix, ffxii-thor-companion |
| `zelda` | Any Zelda | dusklight, zelda-link-to-the-past, zelda-minish-cap, zelda-wind-waker-hd, totk-native, eden-ds |
| `pokemon` | Mainline Pokémon games, PokeMMO, showdown, dexes | kanto-gear, pokedaisy, pokemon-emerald-companion, pokemon-platinum, pokemmo-companion, showdown-ds, pixel-navigator, dualscreendex |
| `fallout` | All Fallout games + Pip-Boy apps | fallout-2-ce-mobile-dual-screen, fallout-4, fnvds, thor-pip-boy |
| `gta` | Grand Theft Auto universe (GTA IV/V + San Andreas) | grand-theft-companion, sa-companion |
| `world of warcraft` | WoW itself (not launcher-only) | ds-forever, ayn-thor-wow-launcher |
| `command and conquer` | C&C series incl. Red Alert & Generals | thor-conquer, thor-ra2, thor-rts |
| `diablo` | Diablo II / III | thor-d2, thor-edition-for-d3 |
| `hollow knight` | HK + Silksong | dualsouls, silksong |
| `metroid` | Metroid series | super-metroid, metroid-prime-hunters |
| `stardew valley` | SDV + companions/mods | stardew-valley, stardual-valley, cinderbox-ds |
| `dragon ball z` | DBZ games | dragon-ball-z-buus-fury, dragon-ball-z-the-legacy-of-goku-ii |
| `resident evil` | RE series | re2ds |
| `ratchet and clank` | R&C games | rerac-for-android-dual-screen-mod |
| `harvest moon`, `age of empires`, `half life`, `goldeneye 007`, `project zomboid`, `monster hunter`, `digimon`, `crash bandicoot`, `banjo kazooie`, `donkey kong`, `chrono trigger`, `civilization`, `heroes of might and magic`, `tokyo` etc. | Other series | harvest-moon, thor-aok, thor-halflife, golden-eye, zomboidds, mhp3rd-companion, digimon-world-2003, ctr, banjo-kazooie, donkey-kong-64, chronoduo, civilization-6, heroes-of-might-and-magic-iii |
| Single titles (`minecraft`, `terraria`, `doom`, `selaco`, `balatro`, `bloodborne`, `sephiria`, `tomba`, `kknd`, `walkthor`, `fusionfall`, `theme hospital`, `caesar iii`, `pt`, `silent hill`, `zeewolf`) | Unique games that are their own group | each respective page |

**Specific game tags** (used together with the series tag for finer grouping): `skyrim`, `morrowind`, `ff7`, `ff9`, `ff12`, `san andreas`, `new vegas`, `red alert`, `generals`, `silksong`, `tears of the kingdom`, `wind waker`, `minish cap`, `a link to the past`, `openmw`.

### 3.2 Platform tags — original hardware/console

`n64`, `snes`, `gba`, `gbc`, `gb`, `ds`, `ps1`, `ps2`, `psp`, `gamecube`, `wii`, `wii u`, `switch`, `zx spectrum`, `pc`, `android`.

### 3.3 Genre tags

`rpg`, `jrpg`, `action rpg`, `fps`, `strategy`, `rts`, `city builder`, `platformer`, `metroidvania`, `racing`, `farming`, `sandbox`, `survival`, `horror`, `survival horror`, `card game`, `roguelike`, `simulation`, `boomer shooter`, `souls like`, `mmo`, `action adventure`, `shooter`, `competitive`.

### 3.4 Project-type / engineering tags

| Tag | Meaning |
|-----|---------|
| `port` | Native recompilation/port of a desktop/console game |
| `recomp` | Static recompilation project (e.g. FF7Recomp, Tomba 2) |
| `mod` | Modification / companion mod (SMAPI, etc.) |
| `launcher` | Game/app launcher |

> `emulator` is a **category** — not a tag. `companion app`, `tool`, `app` are forbidden as tags.

### 3.5 Feature tags — searchable capabilities

`second screen`, `pip boy`, `map`, `hud`, `touch controls`, `walkthrough`, `guides`, `speedrunning`, `screenshot`, `streaming`, `translation`, `customization`, `battery`, `storage`, `offline`, `system utility`, `dashboard`, `macros`, `buttons`, `window management`, `notes`, `timer`, `pokedex`, `rom hacks`, `pda`, `reader`, `comics`, `music`, `chat`, `video`, `twitch`, `spotify`, `alerts`, `gen 1`.

---

## 4. Summary table — proposed tags per page

Pages marked `*` already have a `tags` field that should be **converted/extended**. Category values that would duplicate the tag list are already removed.

| # | Slug | Category | Proposed tags |
|---|------|----------|---------------|
| 1 | armadalive | companion | `second screen`, `hud` |
| 2 | ayn-thor-wow-launcher | app | `world of warcraft`, `mmo`, `launcher` |
| 3 | balatro | game | `balatro`, `card game`, `roguelike` |
| 4 | banjo-kazooie | game | `banjo kazooie`, `platformer`, `n64`, `recomp` |
| 5 | better-dual-screen-assistant | tool | `customization`, `launcher`, `system utility` |
| 6 | bloodborne-thor-companion | game | `bloodborne`, `souls like`, `action rpg`, `port` |
| 7 | bluejay | app | `streaming`, `video`, `music` |
| 8 | caesar-iii-thor | game | `caesar iii`, `city builder`, `strategy`, `port` |
| 9 | chronoduo * | game | `chrono trigger`, `jrpg`, `second screen` |
| 10 | cinderbox-ds | game | `stardew valley`, `mod`, `farming` |
| 11 | civilization-6 | companion | `civilization`, `strategy`, `second screen` |
| 12 | ctr | game | `crash bandicoot`, `racing`, `ps1`, `port` |
| 13 | delphis | companion | `dolphin`, `touch controls`, `hud` |
| 14 | digimon-world-2003 | game | `digimon`, `jrpg`, `ps2`, `second screen` |
| 15 | donkey-kong-64-recompiled-android-ds | game | `donkey kong`, `platformer`, `n64`, `recomp` |
| 16 | doom | game | `doom`, `fps`, `boomer shooter`, `port` |
| 17 | dragon-age-origins-recomp-android-duo | game | `dragon age`, `rpg`, `recomp` |
| 18 | dragon-ball-z-buus-fury | game | `dragon ball z`, `action rpg`, `gba`, `port` |
| 19 | dragon-ball-z-the-legacy-of-goku-ii | game | `dragon ball z`, `action rpg`, `gba`, `port` |
| 20 | ds-forever | companion | `world of warcraft`, `mmo`, `hud` |
| 21 | dualscreen-launcher | tool | `launcher`, `second screen`, `mod` |
| 22 | dualscreendex * | companion | `pokemon`, `pokedex`, `map` |
| 23 | dualsouls | game | `hollow knight`, `metroidvania`, `platformer`, `port` |
| 24 | dusklight | game | `zelda`, `action adventure`, `port` |
| 25 | eden-ds | emulator | `switch`, `zelda`, `second screen` |
| 26 | eden-duo | emulator | `switch`, `second screen` |
| 27 | emulnk | emulator | `dashboard`, `customization`, `second screen` |
| 28 | fallout-2-ce-mobile-dual-screen | game | `fallout`, `rpg`, `pip boy`, `port` |
| 29 | fallout-4 | companion | `fallout`, `pip boy`, `map` |
| 30 | ff7recomp | game | `final fantasy`, `ff7`, `jrpg`, `recomp` |
| 31 | ff9recomp | game | `final fantasy`, `ff9`, `jrpg`, `recomp` |
| 32 | ffxii-thor-companion | companion | `final fantasy`, `ff12`, `jrpg`, `hud` |
| 33 | fnvds | companion | `fallout`, `new vegas`, `pip boy` |
| 34 | game-twin | companion | `guides`, `walkthrough`, `offline`, `second screen` |
| 35 | gba-ds * | emulator | `gba`, `second screen` |
| 36 | gba-duo | companion | `gba`, `gbc`, `second screen` |
| 37 | giraffic | app | `comics`, `reader`, `controller` |
| 38 | golden-eye | game | `goldeneye 007`, `fps`, `n64`, `port` |
| 39 | grand-theft-companion | companion | `gta`, `hud`, `map` |
| 40 | harvest-moon | game | `harvest moon`, `farming`, `simulation`, `n64` |
| 41 | heroes-of-might-and-magic-iii | game | `heroes of might and magic`, `strategy`, `rts`, `port` |
| 42 | jesty-thor-fix | tool | `battery`, `system utility`, `customization` |
| 43 | kanto-gear | game | `pokemon`, `gen 1`, `map`, `second screen` |
| 44 | kknd2-krossfire | game | `kknd`, `rts`, `strategy`, `port` |
| 45 | megingiard | companion | `customization`, `macros`, `touch controls`, `second screen` |
| 46 | metroid-prime-hunters | game | `metroid`, `fps`, `ds`, `port` |
| 47 | mhp3rd-companion | companion | `monster hunter`, `psp`, `offline` |
| 48 | minecraft | companion | `minecraft`, `sandbox`, `survival`, `map` |
| 49 | morrowind | game | `the elder scrolls`, `morrowind`, `openmw`, `rpg` |
| 50 | multishot * | tool | `screenshot`, `second screen` |
| 51 | openfusion-pocket | game | `fusionfall`, `mmo`, `port` |
| 52 | padport | emulator | `rpg maker`, `rpg`, `touch controls` |
| 53 | pixel-guide | companion | `guides`, `walkthrough`, `maps`, `offline` |
| 54 | pixel-navigator | companion | `pokemon`, `rom hacks`, `maps`, `walkthrough` |
| 55 | pokedaisy | emulator | `pokemon`, `gb`, `gba`, `ds` |
| 56 | pokemmo-companion | companion | `pokemon`, `mmo`, `alerts` |
| 57 | pokemon-emerald-companion | companion | `pokemon`, `gba`, `hud`, `map` |
| 58 | pokemon-platinum | game | `pokemon`, `ds`, `port`, `second screen` |
| 59 | ppsspp-duo | emulator | `psp`, `second screen`, `touch controls` |
| 60 | pt-for-android | game | `pt`, `silent hill`, `horror`, `port` |
| 61 | re2ds | emulator | `resident evil`, `survival horror`, `gamecube`, `map` |
| 62 | rerac-for-android-dual-screen-mod | emulator | `ratchet and clank`, `ps2`, `platformer`, `mod` |
| 63 | sa-companion | companion | `gta`, `san andreas`, `hud`, `pda` |
| 64 | selaco | game | `selaco`, `fps`, `boomer shooter`, `port` |
| 65 | sephiria-companion | companion | `sephiria`, `rpg`, `hud` |
| 66 | showdown-ds | companion | `pokemon`, `competitive`, `second screen` |
| 67 | silksong | game | `hollow knight`, `silksong`, `metroidvania`, `platformer` |
| 68 | skyrim | companion | `the elder scrolls`, `skyrim`, `rpg`, `map` |
| 69 | skyrimse-dualscreen | companion | `the elder scrolls`, `skyrim`, `rpg`, `second screen` |
| 70 | sleepmanager | tool | `battery`, `system utility` |
| 71 | square-ds | app | `music`, `spotify`, `streaming` |
| 72 | stardew-valley | game | `stardew valley`, `farming`, `simulation`, `map` |
| 73 | stardual-valley | companion | `stardew valley`, `mod`, `farming`, `second screen` |
| 74 | super-metroid | game | `metroid`, `metroidvania`, `snes`, `port` |
| 75 | terraria-dual-screen-companion | companion | `terraria`, `sandbox`, `survival`, `second screen` |
| 76 | theme-hospital-ds-for-thor | game | `theme hospital`, `simulation`, `port` |
| 77 | thor-aok | game | `age of empires`, `rts`, `strategy`, `port` |
| 78 | thor-back-button-hero | tool | `customization`, `buttons`, `system utility` |
| 79 | thor-conquer | game | `command and conquer`, `rts`, `strategy`, `port` |
| 80 | thor-d2 | game | `diablo`, `action rpg`, `port` |
| 81 | thor-edition-for-d3 | game | `diablo`, `action rpg`, `port` |
| 82 | thor-ffix | companion | `final fantasy`, `ff9`, `jrpg`, `hud` |
| 83 | thor-halflife | game | `half life`, `fps`, `hud`, `port` |
| 84 | thor-pip-boy | companion | `fallout`, `pip boy`, `hud` |
| 85 | thor-ra2 | game | `command and conquer`, `red alert`, `rts`, `port` |
| 86 | thor-rts | game | `command and conquer`, `generals`, `rts`, `port` |
| 87 | thor-speedrunsplits * | companion | `speedrunning`, `timer` |
| 88 | thordirstat | app | `storage`, `disk usage`, `system utility` |
| 89 | thornotes | companion | `notes`, `offline` |
| 90 | thorstream | app | `streaming`, `twitch`, `chat` |
| 91 | thortranslate | companion | `translation`, `ai`, `ocr` |
| 92 | tomba-2 | game | `tomba`, `platformer`, `ps1`, `recomp` |
| 93 | totk-native | game | `zelda`, `tears of the kingdom`, `switch`, `port` |
| 94 | walkthor | companion | `walkthor`, `guides`, `second screen` |
| 95 | wayfinder | tool | `launcher`, `customization`, `window management` |
| 96 | wiids | game | `wii`, `second screen`, `motion controls` |
| 97 | zedex | emulator | `zx spectrum`, `retro`, `second screen` |
| 98 | zeewolf-style-helicopter-game | game | `zeewolf`, `shooter`, `retro` |
| 99 | zelda-link-to-the-past | game | `zelda`, `a link to the past`, `snes`, `port` |
| 100 | zelda-minish-cap | game | `zelda`, `minish cap`, `gba`, `port` |
| 101 | zelda-wind-waker-hd | game | `zelda`, `wind waker`, `wii u`, `port` |
| 102 | zomboidds | companion | `project zomboid`, `survival`, `map`, `second screen` |

> `how-to` is a system page — no project tags. The template example inside
> [`content/how-to/index.md`](../../content/how-to/index.md:68) that shows `tags: [tag1, tag2]`
> must be updated with a real example (e.g. `tags: ["zelda", "map", "second screen"]`).

---

## 5. Single source of truth — `lib/tags.ts`

Create `lib/tags.ts` mirroring [`lib/categories.ts`](../../lib/categories.ts:1), imported by **both** the Nuxt app and the Reddit pipeline:

```ts
/** Ordered, human-readable tag groups. */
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
 * folded into the vocabulary over time (see pipeline section).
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
  // project type (no category duplicates!)
  port: 'project-type',
  recomp: 'project-type',
  mod: 'project-type',
  launcher: 'project-type',
  // features
  'second screen': 'feature',
  'pip boy': 'feature',
  map: 'feature',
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
```

### 5.1 Where it plugs into the Nuxt app

- Import `IS_KNOWN_TAG`/`ALL_TAGS`/`normalizeTag` from [`lib/tags.ts`](../../lib/tags.ts).
- Nothing else is needed for search — [`filterArticles`](../../composables/useArticles.ts:94) already searches `article.tags`
  and `toLowerCase()`/`includes()` works with spaces.
- **Optional (recommendations):** add `getRelatedArticles(article, limit)` scoring other articles by shared tag count
  (series > platform > genre weighting) to render a "Similar projects" block on [`pages/project/[slug].vue`](../../pages/project/[slug].vue:1).

### 5.2 Where it plugs into the Reddit pipeline — closed list + extension

The pipeline must **not** only pick tags from the list — it must be able to **add new tags** when content needs them:

1. `tags` field in [`pageFrontmatterSchema`](../../scripts/reddit-pipeline/content/template/lib/types.ts:105) —
   **not** `z.enum` (which would lock the vocabulary), but a validating shape:

   ```ts
   tags: z
     .array(
       z.string().min(1).max(40).transform(normalizeTag),
     )
     .max(5)
     .optional(),
   ```

   Unknown-but-valid tags pass validation; they are simply not yet in `TAG_VOCABULARY`.

2. Include `TAG_PROMPT_GUIDE` in the create/update agent prompts (same place
   [`CATEGORY_PROMPT_GUIDE`](../../scripts/reddit-pipeline/content/template/lib/types.ts:60) is injected), with instructions:
   - prefer known tags from the list;
   - **you may propose new tags** (lowercase, single spaces) when no existing tag fits;
   - 2–5 tags per page; never use a category name as a tag.

3. **Vocabulary extension loop** (keeps `lib/tags.ts` in sync):
   - helper `collectUnknownTags(pages)` gathers every tag not in `TAG_VOCABULARY`;
   - a small script (or the GitHub PR review step of the pipeline) prints the unknown tags and a suggested group,
     and they get added to `lib/tags.ts` in the same PR — this is how the "can add tags" requirement is closed:
     agents can invent a tag, and because the page frontmatter is written with it, the vocabulary follows
     (a `group` guessing helper suggests `series`/`platform`/`genre` by overlapping with `CATEGORY_DEFINITIONS` and media content).
   - `config` gains `REDDIT_TAGS_MAX` (default `5`) and `REDDIT_TAGS_ALLOW_NEW` (default `true`) for dry-run testing.

4. Validate in the create/update stage tests: known-tag reuse and new-tag proposal paths
   (mirror existing tests in [`scripts/reddit-pipeline/agents/create/tests/create.spec.ts`](../../scripts/reddit-pipeline/agents/create/tests/create.spec.ts)).

### 5.3 Mandatory: content ↔ vocabulary sync tests

Tests are **required** to prove that every tag used in `content/` comes from the vocabulary.
This mirrors the category enforcement already present in
[`scripts/reddit-pipeline/content/template/tests/categories.spec.ts`](../../scripts/reddit-pipeline/content/template/tests/categories.spec.ts),
where `scanContentPages()` walks every `content/<slug>/index.md`, parses the frontmatter
and checks `data.category` against the vocabulary.

Mirror the same pattern for tags in a new spec
`scripts/reddit-pipeline/content/template/tests/tags.spec.ts`:

```ts
// Same scan approach as categories.spec.ts: readdir content/, parse frontmatter, read data.tags
interface ScannedPageTags {
  slug: string;
  tags: unknown;
}

function scanContentPagesTags(): ScannedPageTags[] {
  // walk content/, parseFrontmatter(raw), return { slug, tags: data.tags }
}

describe('tag vocabulary', () => {
  it('every tag in content/ is a known tag', () => {
    for (const page of scanContentPagesTags()) {
      for (const tag of page.tags ?? []) {
        expect(String(tag)).toSatisfy((t) => isKnownTag(normalizeTag(t)));
      }
    }
  });

  it('never uses a category name as a tag', () => {
    for (const page of scanContentPagesTags()) {
      for (const tag of page.tags ?? []) {
        expect(PAGE_CATEGORIES).not.toContain(normalizeTag(String(tag)));
      }
    }
  });

  it('keeps tags canonical (lowercase, spaces, no hyphens)', () => {
    for (const page of scanContentPagesTags()) {
      for (const tag of page.tags ?? []) {
        expect(normalizeTag(String(tag))).toBe(String(tag));
      }
    }
  });

  it('describes every known tag in the agent prompt guide', () => {
    for (const tag of ALL_TAGS) {
      expect(TAG_PROMPT_GUIDE).toContain(`"${tag}"`);
    }
  });
});
```

> **RULE:** a tag used in `content/` that is absent from `TAG_VOCABULARY` fails the test
> (red CI), so before using a new tag it must first be added to `lib/tags.ts` — the same
> "vocabulary is the single source of truth" enforcement that already exists for categories.
> New tags proposed by the pipeline (`REDDIT_TAGS_ALLOW_NEW=true`) go through the same PR flow:
> page tag added → `lib/tags.ts` updated → test goes green.

---

## 6. Files to change

| File | Change |
|------|--------|
| `lib/tags.ts` | **New** — vocabulary + `normalizeTag` + `isKnownTag` + `TAG_PROMPT_GUIDE` |
| `content/chronoduo/index.md` | Convert tags: `chrono-trigger, dual-screen, companion` → `chrono trigger`, `second screen`, `jrpg` |
| `content/how-to/index.md` | Replace `tag1`/`tag2` example with real tags example |
| all other 98 pages | Add `tags` per summary table |
| `scripts/reddit-pipeline/content/template/lib/types.ts` | Add `tags` to `pageFrontmatterSchema` + export tag helpers |
| `scripts/reddit-pipeline/content/template/tests/tags.spec.ts` | **New (mandatory)** — content tags ⊂ vocabulary, no category duplicates, canonical format |
| create/update agents | Inject `TAG_PROMPT_GUIDE` |
| `scripts/reddit-pipeline/config` | Add `REDDIT_TAGS_MAX` / `REDDIT_TAGS_ALLOW_NEW` (optional) |
| agent tests | Cover known/new tag paths |
| `composables/useArticles.ts` | No change required for search (already searches tags) |
| `pages/project/[slug].vue` | Optional: "Similar projects" block |

---

## 7. Benefits recap

- **Search:** typing a series/platform/genre name will match many pages (already wired in `useArticles`).
- **Grouping:** `the elder scrolls`, `final fantasy`, `zelda`, `pokemon`, `fallout`, `gta`, `command and conquer` — each groups several pages.
- **Recommendations:** series tags make "similar projects" trivial to implement.
- **No category duplication:** tags enrich, never mirror, the category system.
- **Polyglot-friendly values:** spaces instead of hyphens read and type naturally (`the elder scrolls`).
- **Pipeline can grow the vocabulary:** agents propose new tags, a review step folds them into `lib/tags.ts`.
- **Enforced by tests:** `tags.spec.ts` fails the CI if any page tag is not in `TAG_VOCABULARY`
  (same enforcement as category tests) — vocabulary and content can never drift.

---

## 8. Open questions

1. Should the "Similar projects" recommendations block be implemented in this iteration, or only the tagging + vocabulary?
2. Max tags per page = 5 — confirm.
3. `ai` and `ocr` are proposed for thortranslate — okay to keep such "tech" tags, or restrict vocabulary to games/platforms/genres/features?