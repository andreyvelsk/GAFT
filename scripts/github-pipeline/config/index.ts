import { z } from 'zod';

import {
  DEFAULT_BATCH_SIZE,
  DEFAULT_DECISIONS_BASE_URL,
  DEFAULT_DECISIONS_MODEL,
  DEFAULT_LOOKBACK_HOURS,
  DEFAULT_MAX_PROJECTS,
  DEFAULT_MIN_STARS,
  DEFAULT_MODELS,
  DEFAULT_PIPELINE_MODE,
  DEFAULT_QUERIES,
  QUERIES_SEPARATOR,
} from '../shared/lib/constants';
import { loadDotenv } from '../../reddit-pipeline/shared/lib/env';
import type { AppConfig } from './lib/types';

/** Read an env var, treating missing/blank values as `undefined`. */
function envValue(env: NodeJS.ProcessEnv, name: string): string | undefined {
  const value = env[name];
  if (value === undefined || value.trim() === '') {
    return undefined;
  }
  return value;
}

/** Build a boolean-ish env schema with an explicit default, rejecting unknown values. */
function booleanEnv(
  defaultValue: 'true' | 'false',
): z.ZodType<boolean, z.ZodTypeDef, unknown> {
  return z
    .string()
    .default(defaultValue)
    .transform((value) => value.trim().toLowerCase())
    .pipe(z.enum(['true', 'false', '1', '0', 'yes', 'no']))
    .transform((value) => value === 'true' || value === '1' || value === 'yes');
}

const envSchema = z.object({
  OPENROUTER_API_KEY: z.string().default(''),
  OPENROUTER_BASE_URL: z.string().default(''),
  OPENROUTER_DEFAULT_MODEL: z.string().default(''),
  GITHUB_FILTER_MODEL: z.string().default(''),
  GITHUB_MATCH_MODEL: z.string().default(''),
  GITHUB_CREATE_MODEL: z.string().default(''),
  GITHUB_UPDATE_MODEL: z.string().default(''),
  GITHUB_CATEGORY_MODEL: z.string().default(''),
  OPENROUTER_DECISIONS_BASE_URL: z.string().default(''),
  GITHUB_DECISIONS_MODEL: z.string().default(''),
  GITHUB_FILTER_BACKEND: z.enum(['jev', 'llm']).default('llm'),
  GITHUB_MATCH_BACKEND: z.enum(['jev', 'llm']).default('llm'),
  GITHUB_CATEGORY_BACKEND: z.enum(['jev', 'llm']).default('llm'),
  GITHUB_FILTER_THRESHOLD: z.coerce.number().min(0).max(1).default(0.8),
  GITHUB_MATCH_THRESHOLD: z.coerce.number().min(0).max(1).default(0.8),
  GITHUB_CATEGORY_THRESHOLD: z.coerce.number().min(0).max(1).default(0.8),
  GITHUB_LOOKBACK_HOURS: z.coerce
    .number()
    .int()
    .positive()
    .default(DEFAULT_LOOKBACK_HOURS),
  GITHUB_BATCH_SIZE: z.coerce
    .number()
    .int()
    .positive()
    .default(DEFAULT_BATCH_SIZE),
  GITHUB_MAX_PROJECTS: z.coerce
    .number()
    .int()
    .nonnegative()
    .default(DEFAULT_MAX_PROJECTS),
  GITHUB_MIN_STARS: z.coerce
    .number()
    .int()
    .nonnegative()
    .default(DEFAULT_MIN_STARS),
  GITHUB_QUERIES: z.string().default(DEFAULT_QUERIES.join(QUERIES_SEPARATOR)),
  GITHUB_DRY_RUN: booleanEnv('false'),
  GITHUB_TAGS_ALLOW_NEW: booleanEnv('true'),
  GITHUB_MODE: z
    .enum(['review', 'full', 'approve'])
    .default(DEFAULT_PIPELINE_MODE),
});

/** Use the env value when present, otherwise the fallback default. */
function resolveModel(value: string, fallback: string): string {
  return value === '' ? fallback : value;
}

/** Split the raw `GITHUB_QUERIES` value into non-blank queries. */
export function parseQueries(value: string): string[] {
  return value
    .split(QUERIES_SEPARATOR)
    .map((query) => query.trim())
    .filter((query) => query.length > 0);
}

/** Parse and validate the configuration from the given environment. */
export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const parsed = envSchema.parse({
    OPENROUTER_API_KEY: envValue(env, 'OPENROUTER_API_KEY'),
    OPENROUTER_BASE_URL: envValue(env, 'OPENROUTER_BASE_URL'),
    OPENROUTER_DEFAULT_MODEL: envValue(env, 'OPENROUTER_DEFAULT_MODEL'),
    GITHUB_FILTER_MODEL: envValue(env, 'GITHUB_FILTER_MODEL'),
    GITHUB_MATCH_MODEL: envValue(env, 'GITHUB_MATCH_MODEL'),
    GITHUB_CREATE_MODEL: envValue(env, 'GITHUB_CREATE_MODEL'),
    GITHUB_UPDATE_MODEL: envValue(env, 'GITHUB_UPDATE_MODEL'),
    GITHUB_CATEGORY_MODEL: envValue(env, 'GITHUB_CATEGORY_MODEL'),
    OPENROUTER_DECISIONS_BASE_URL: envValue(
      env,
      'OPENROUTER_DECISIONS_BASE_URL',
    ),
    GITHUB_DECISIONS_MODEL: envValue(env, 'GITHUB_DECISIONS_MODEL'),
    GITHUB_FILTER_BACKEND: envValue(env, 'GITHUB_FILTER_BACKEND'),
    GITHUB_MATCH_BACKEND: envValue(env, 'GITHUB_MATCH_BACKEND'),
    GITHUB_CATEGORY_BACKEND: envValue(env, 'GITHUB_CATEGORY_BACKEND'),
    GITHUB_FILTER_THRESHOLD: envValue(env, 'GITHUB_FILTER_THRESHOLD'),
    GITHUB_MATCH_THRESHOLD: envValue(env, 'GITHUB_MATCH_THRESHOLD'),
    GITHUB_CATEGORY_THRESHOLD: envValue(env, 'GITHUB_CATEGORY_THRESHOLD'),
    GITHUB_LOOKBACK_HOURS: envValue(env, 'GITHUB_LOOKBACK_HOURS'),
    GITHUB_BATCH_SIZE: envValue(env, 'GITHUB_BATCH_SIZE'),
    GITHUB_MAX_PROJECTS: envValue(env, 'GITHUB_MAX_PROJECTS'),
    GITHUB_MIN_STARS: envValue(env, 'GITHUB_MIN_STARS'),
    GITHUB_QUERIES: envValue(env, 'GITHUB_QUERIES'),
    GITHUB_DRY_RUN: envValue(env, 'GITHUB_DRY_RUN'),
    GITHUB_TAGS_ALLOW_NEW: envValue(env, 'GITHUB_TAGS_ALLOW_NEW'),
    GITHUB_MODE: envValue(env, 'GITHUB_MODE'),
  });

  const queries = parseQueries(parsed.GITHUB_QUERIES);

  return {
    openrouter: {
      apiKey: parsed.OPENROUTER_API_KEY,
      baseUrl:
        parsed.OPENROUTER_BASE_URL === ''
          ? undefined
          : parsed.OPENROUTER_BASE_URL,
      defaultModel: resolveModel(
        parsed.OPENROUTER_DEFAULT_MODEL,
        DEFAULT_MODELS.fallback,
      ),
    },
    decisions: {
      baseUrl:
        parsed.OPENROUTER_DECISIONS_BASE_URL === ''
          ? DEFAULT_DECISIONS_BASE_URL
          : parsed.OPENROUTER_DECISIONS_BASE_URL,
      model: resolveModel(parsed.GITHUB_DECISIONS_MODEL, DEFAULT_DECISIONS_MODEL),
    },
    backends: {
      filter: parsed.GITHUB_FILTER_BACKEND,
      match: parsed.GITHUB_MATCH_BACKEND,
      category: parsed.GITHUB_CATEGORY_BACKEND,
    },
    thresholds: {
      filter: parsed.GITHUB_FILTER_THRESHOLD,
      match: parsed.GITHUB_MATCH_THRESHOLD,
      category: parsed.GITHUB_CATEGORY_THRESHOLD,
    },
    models: {
      filter: resolveModel(parsed.GITHUB_FILTER_MODEL, DEFAULT_MODELS.filter),
      match: resolveModel(parsed.GITHUB_MATCH_MODEL, DEFAULT_MODELS.match),
      create: resolveModel(parsed.GITHUB_CREATE_MODEL, DEFAULT_MODELS.create),
      update: resolveModel(parsed.GITHUB_UPDATE_MODEL, DEFAULT_MODELS.update),
      category: resolveModel(
        parsed.GITHUB_CATEGORY_MODEL,
        DEFAULT_MODELS.category,
      ),
    },
    github: {
      lookbackHours: parsed.GITHUB_LOOKBACK_HOURS,
      batchSize: parsed.GITHUB_BATCH_SIZE,
      maxProjects: parsed.GITHUB_MAX_PROJECTS,
      minStars: parsed.GITHUB_MIN_STARS,
      queries: queries.length > 0 ? queries : [...DEFAULT_QUERIES],
      dryRun: parsed.GITHUB_DRY_RUN,
      tagsAllowNew: parsed.GITHUB_TAGS_ALLOW_NEW,
      mode: parsed.GITHUB_MODE,
    },
  };
}

// Load `.env` before resolving the configuration (no-op when absent). Skipped
// under Vitest so unit tests keep an isolated, explicit environment.
if (process.env.VITEST === undefined) {
  loadDotenv();
}

/** Configuration resolved from the current process environment. */
export const config: AppConfig = loadConfig();
