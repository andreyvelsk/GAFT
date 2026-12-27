import { join } from 'node:path';

import {
  PLANS_DIR,
} from '../../../reddit-pipeline/shared/lib/constants';

/** Directory with the run reports (shared with the reddit pipeline). */
export { PLANS_DIR } from '../../../reddit-pipeline/shared/lib/constants';

/** Default path of the machine-readable run report (JSON). */
export const GITHUB_REPORT_FILE = join(PLANS_DIR, 'github-pipeline-report.json');

/** Default path of the machine-readable review ledger (JSON). */
export const GITHUB_REVIEW_FILE = join(
  PLANS_DIR,
  'github-pipeline-review.json',
);

/** Default path of the human-readable review ledger (Markdown). */
export const GITHUB_REVIEW_MARKDOWN_FILE = join(
  PLANS_DIR,
  'github-pipeline-review.md',
);

/** Default lookback window in hours. */
export const DEFAULT_LOOKBACK_HOURS = 24;

/** Default number of projects per LLM batch. */
export const DEFAULT_BATCH_SIZE = 10;

/**
 * Default minimum star count of a discovered repository. Repositories with
 * fewer stars are dropped by the deterministic prefilter before the LLM
 * filter agent runs. `0` disables the prefilter.
 */
export const DEFAULT_MIN_STARS = 10;

/** Default project limit per run (0 = unlimited). */
export const DEFAULT_MAX_PROJECTS = 0;

/** Default pipeline mode when neither the CLI nor the environment sets one. */
export const DEFAULT_PIPELINE_MODE = 'review';

/** Default retention window of the review ledger (in days). */
export { DEFAULT_REVIEW_RETENTION_DAYS } from '../../../reddit-pipeline/shared/lib/constants';

/** Default System One base URL (OpenRouter-compatible gateway). */
export { DEFAULT_DECISIONS_BASE_URL } from '../../../reddit-pipeline/shared/lib/constants';

/** Default System One model (used when `GITHUB_DECISIONS_MODEL` is empty). */
export { DEFAULT_DECISIONS_MODEL } from '../../../reddit-pipeline/shared/lib/constants';

/** Fallback models per agent (used when the matching env var is empty). */
export { DEFAULT_MODELS } from '../../../reddit-pipeline/shared/lib/constants';

/**
 * Default keyword queries for the GitHub repository search. One search request
 * per query per run. The queries cover the popular dual-screen Android
 * handhelds, not just the AYN Thor.
 */
export const DEFAULT_QUERIES: readonly string[] = [
  '"ayn thor"',
  'aynthor',
  '"retroid duo"',
  '"retroid pocket duo"',
  '"anbernic rg dds"',
  '"dual screen handheld"',
  '"dual-screen handheld"',
  '"dual screen android"',
];

/** Separator of the `GITHUB_QUERIES` environment variable. */
export const QUERIES_SEPARATOR = ';';

/** Maximum number of search result pages requested per query. */
export const MAX_SEARCH_PAGES = 10;

/** Number of repositories requested per search page. */
export const SEARCH_PAGE_SIZE = 100;
