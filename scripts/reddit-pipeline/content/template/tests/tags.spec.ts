import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import { PAGE_CATEGORIES } from '../../../../../lib/categories';
import {
  ALL_TAGS,
  TAG_GROUPS,
  TAG_PROMPT_GUIDE,
  TAG_VOCABULARY,
  isKnownTag,
  normalizeTag,
} from '../../../../../lib/tags';
import { parseFrontmatter } from '../../frontmatter';

/** Absolute path of the `content/` directory at the repository root. */
const CONTENT_DIR = fileURLToPath(
  new URL('../../../../../content/', import.meta.url),
);

/** A content page and the raw tags read from its frontmatter. */
interface ScannedPageTags {
  slug: string;
  tags: unknown;
}

/** Read every `<slug>/index.md` under `content/` and its tags. */
function scanContentPagesTags(): ScannedPageTags[] {
  const pages: ScannedPageTags[] = [];
  for (const entry of readdirSync(CONTENT_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) {
      continue;
    }
    const indexPath = join(CONTENT_DIR, entry.name, 'index.md');
    // Some directories hold shared assets rather than a page.
    if (!existsSync(indexPath)) {
      continue;
    }
    const raw = readFileSync(indexPath, 'utf8');
    const { data } = parseFrontmatter(raw);
    pages.push({ slug: entry.name, tags: data.tags });
  }
  return pages;
}

/** Coerce the raw `tags` frontmatter value into a string array. */
function asTagList(tags: unknown): string[] {
  return Array.isArray(tags) ? tags.map((tag) => String(tag)) : [];
}

describe('tag vocabulary', () => {
  it('exposes the five tag groups in order', () => {
    expect(TAG_GROUPS).toEqual([
      'series',
      'platform',
      'genre',
      'project-type',
      'feature',
    ]);
  });

  it('maps every known tag to a valid group', () => {
    for (const tag of ALL_TAGS) {
      expect(TAG_GROUPS).toContain(TAG_VOCABULARY[tag]);
    }
  });

  it('reports membership through isKnownTag', () => {
    expect(isKnownTag('zelda')).toBe(true);
    expect(isKnownTag('the elder scrolls')).toBe(true);
    expect(isKnownTag('second screen')).toBe(false);
    expect(isKnownTag('unknown-tag')).toBe(false);
    expect(isKnownTag('')).toBe(false);
  });

  it('normalizes tags to lowercase with single spaces', () => {
    expect(normalizeTag('  The Elder   Scrolls ')).toBe('the elder scrolls');
    expect(normalizeTag('ZELDA')).toBe('zelda');
    expect(normalizeTag('wii-u')).toBe('wii-u');
  });

  it('never uses a category name as a tag', () => {
    for (const category of PAGE_CATEGORIES) {
      expect(isKnownTag(category)).toBe(false);
    }
  });

  it('describes every known tag in the agent prompt guide', () => {
    for (const tag of ALL_TAGS) {
      expect(TAG_PROMPT_GUIDE).toContain(`"${tag}"`);
      expect(TAG_PROMPT_GUIDE).toContain(TAG_VOCABULARY[tag]);
    }
  });
});

describe('content pages', () => {
  const pages = scanContentPagesTags();

  it('finds every content page', () => {
    expect(pages.length).toBeGreaterThan(0);
  });

  it('every tag in content/ is a known tag', () => {
    for (const page of pages) {
      for (const tag of asTagList(page.tags)) {
        expect(
          isKnownTag(normalizeTag(tag)),
          `${page.slug}: ${tag}`,
        ).toBe(true);
      }
    }
  });

  it('never uses a category name as a tag', () => {
    for (const page of pages) {
      for (const tag of asTagList(page.tags)) {
        expect(PAGE_CATEGORIES, `${page.slug}: ${tag}`).not.toContain(
          normalizeTag(tag),
        );
      }
    }
  });

  it('keeps tags canonical (lowercase, spaces, no hyphens)', () => {
    for (const page of pages) {
      for (const tag of asTagList(page.tags)) {
        expect(normalizeTag(tag), `${page.slug}: ${tag}`).toBe(tag);
      }
    }
  });

  it('keeps at most 5 tags per page', () => {
    for (const page of pages) {
      expect(asTagList(page.tags).length, page.slug).toBeLessThanOrEqual(5);
    }
  });
});
