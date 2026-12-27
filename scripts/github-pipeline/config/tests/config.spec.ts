import { describe, expect, it } from 'vitest';

import { loadConfig, parseQueries } from '../index';
import { DEFAULT_QUERIES } from '../../shared/lib/constants';

/** Minimal environment satisfying the schema defaults. */
function baseEnv(): NodeJS.ProcessEnv {
  return {};
}

describe('parseQueries', () => {
  it('splits the raw value on the separator and drops blanks', () => {
    expect(parseQueries('"ayn thor";; aynthor; ')).toEqual([
      '"ayn thor"',
      'aynthor',
    ]);
  });

  it('returns an empty list for a blank value', () => {
    expect(parseQueries('  ')).toEqual([]);
  });
});

describe('loadConfig', () => {
  it('applies the built-in defaults', () => {
    const cfg = loadConfig(baseEnv());

    expect(cfg.github.lookbackHours).toBe(24);
    expect(cfg.github.maxProjects).toBe(0);
    expect(cfg.github.minStars).toBe(10);
    expect(cfg.github.batchSize).toBe(10);
    expect(cfg.github.dryRun).toBe(false);
    expect(cfg.github.mode).toBe('review');
    expect(cfg.github.queries).toEqual(DEFAULT_QUERIES);
    expect(cfg.backends).toEqual({
      filter: 'llm',
      match: 'llm',
      category: 'llm',
    });
    expect(cfg.thresholds).toEqual({
      filter: 0.8,
      match: 0.8,
      category: 0.8,
    });
  });

  it('reads the GITHUB_* variables', () => {
    const cfg = loadConfig({
      ...baseEnv(),
      GITHUB_LOOKBACK_HOURS: '48',
      GITHUB_MAX_PROJECTS: '5',
      GITHUB_MIN_STARS: '25',
      GITHUB_BATCH_SIZE: '3',
      GITHUB_QUERIES: '"ayn thor";"retroid duo"',
      GITHUB_FILTER_BACKEND: 'jev',
      GITHUB_MATCH_BACKEND: 'jev',
      GITHUB_CATEGORY_BACKEND: 'jev',
      GITHUB_FILTER_THRESHOLD: '0.6',
      GITHUB_MATCH_MODEL: 'test/match',
      GITHUB_CREATE_MODEL: 'test/create',
      GITHUB_DECISIONS_MODEL: 'test/jev',
      GITHUB_DRY_RUN: 'true',
      GITHUB_MODE: 'full',
    });

    expect(cfg.github.lookbackHours).toBe(48);
    expect(cfg.github.maxProjects).toBe(5);
    expect(cfg.github.minStars).toBe(25);
    expect(cfg.github.batchSize).toBe(3);
    expect(cfg.github.queries).toEqual(['"ayn thor"', '"retroid duo"']);
    expect(cfg.backends).toEqual({
      filter: 'jev',
      match: 'jev',
      category: 'jev',
    });
    expect(cfg.thresholds.filter).toBe(0.6);
    expect(cfg.models.match).toBe('test/match');
    expect(cfg.models.create).toBe('test/create');
    expect(cfg.decisions.model).toBe('test/jev');
    expect(cfg.github.dryRun).toBe(true);
    expect(cfg.github.mode).toBe('full');
  });

  it('falls back to the default queries when the value is blank', () => {
    const cfg = loadConfig({ ...baseEnv(), GITHUB_QUERIES: '  ' });
    expect(cfg.github.queries).toEqual(DEFAULT_QUERIES);
  });

  it('rejects an invalid backend', () => {
    expect(() =>
      loadConfig({ ...baseEnv(), GITHUB_FILTER_BACKEND: 'magic' }),
    ).toThrow();
  });

  it('rejects an out-of-range threshold', () => {
    expect(() =>
      loadConfig({ ...baseEnv(), GITHUB_FILTER_THRESHOLD: '1.5' }),
    ).toThrow();
  });

  it('accepts zero as the disabled star prefilter', () => {
    const cfg = loadConfig({ ...baseEnv(), GITHUB_MIN_STARS: '0' });
    expect(cfg.github.minStars).toBe(0);
  });
});
