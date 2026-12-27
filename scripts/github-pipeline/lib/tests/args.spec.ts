import { describe, expect, it } from 'vitest';

import { loadConfig } from '../../config';
import { applyArgs, orchestratorOptionsFromArgs, parseArgs } from '../args';
import type { AppConfig } from '../../config/lib/types';

/** Build a resolved configuration with sensible defaults plus overrides. */
function makeConfig(overrides: Partial<AppConfig['github']> = {}): AppConfig {
  const base = loadConfig({});
  return {
    ...base,
    github: {
      ...base.github,
      ...overrides,
    },
  };
}

describe('parseArgs', () => {
  it('parses the window, limit, star prefilter and queries', () => {
    const args = parseArgs([
      '--hours',
      '48',
      '--max-projects',
      '10',
      '--min-stars',
      '25',
      '--queries',
      '"ayn thor";aynthor',
      '--batch-size',
      '5',
    ]);

    expect(args.lookbackHours).toBe(48);
    expect(args.maxProjects).toBe(10);
    expect(args.minStars).toBe(25);
    expect(args.queries).toEqual(['"ayn thor"', 'aynthor']);
    expect(args.batchSize).toBe(5);
  });

  it('supports the --flag=value form', () => {
    const args = parseArgs(['--hours=72', '--mode=full']);
    expect(args.lookbackHours).toBe(72);
    expect(args.mode).toBe('full');
  });

  it('parses the approve references and enables approve mode', () => {
    const args = parseArgs(['--approve', 'owner/one,owner/two owner/three']);
    expect(args.approveRepoRefs).toEqual([
      { owner: 'owner', repo: 'one' },
      { owner: 'owner', repo: 'two' },
      { owner: 'owner', repo: 'three' },
    ]);
    expect(args.mode).toBe('approve');
  });

  it('rejects a malformed approve reference', () => {
    expect(() => parseArgs(['--approve', 'not-a-ref'])).toThrow(
      'invalid value for --approve',
    );
  });

  it('spreads the backend, model and threshold over every agent', () => {
    const args = parseArgs([
      '--backend',
      'jev',
      '--model',
      'test/model',
      '--threshold',
      '0.5',
    ]);

    expect(args.filterBackend).toBe('jev');
    expect(args.matchBackend).toBe('jev');
    expect(args.categoryBackend).toBe('jev');
    expect(args.filterModel).toBe('test/model');
    expect(args.createModel).toBe('test/model');
    expect(args.filterThreshold).toBe(0.5);
  });

  it('rejects unknown options and malformed values', () => {
    expect(() => parseArgs(['--nope'])).toThrow('unknown option: --nope');
    expect(() => parseArgs(['--hours', 'zero'])).toThrow(
      'invalid value for --hours',
    );
    expect(() => parseArgs(['--mode', 'yolo'])).toThrow(
      'invalid value for --mode',
    );
    expect(() => parseArgs(['--threshold', '2'])).toThrow(
      'invalid value for --threshold',
    );
  });

  it('ignores positional arguments and the -- separator', () => {
    const args = parseArgs(['positional', '--', 'more']);
    expect(args).toEqual({ help: false });
  });
});

describe('applyArgs', () => {
  it('keeps the config values for absent arguments', () => {
    const cfg = applyArgs(makeConfig(), { help: false });
    expect(cfg.github.lookbackHours).toBe(24);
    expect(cfg.backends.filter).toBe('llm');
  });

  it('applies the argument overrides', () => {
    const cfg = applyArgs(makeConfig(), {
      help: false,
      lookbackHours: 12,
      maxProjects: 2,
      minStars: 50,
      mode: 'full',
      filterBackend: 'jev',
      filterThreshold: 0.4,
      filterModel: 'test/filter',
      queries: ['"ayn thor"'],
    });

    expect(cfg.github.lookbackHours).toBe(12);
    expect(cfg.github.maxProjects).toBe(2);
    expect(cfg.github.minStars).toBe(50);
    expect(cfg.github.mode).toBe('full');
    expect(cfg.backends.filter).toBe('jev');
    expect(cfg.thresholds.filter).toBe(0.4);
    expect(cfg.models.filter).toBe('test/filter');
    expect(cfg.github.queries).toEqual(['"ayn thor"']);
  });
});

describe('orchestratorOptionsFromArgs', () => {
  it('omits the absent fields and forwards the present ones', () => {
    expect(orchestratorOptionsFromArgs({ help: false })).toEqual({});

    const options = orchestratorOptionsFromArgs({
      help: false,
      reportPath: '/tmp/report.json',
      writeReport: false,
      approveRepoRefs: [{ owner: 'me', repo: 'app' }],
    });
    expect(options.reportPath).toBe('/tmp/report.json');
    expect(options.writeReport).toBe(false);
    expect(options.approveRepoRefs).toEqual([{ owner: 'me', repo: 'app' }]);
  });
});
