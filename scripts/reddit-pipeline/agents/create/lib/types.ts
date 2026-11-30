import type { LanguageModel } from 'ai';
import { z } from 'zod';

import type { MediaPlanItem } from '../../../content/media';
import {
  normalizeTag,
  pageSectionsSchema,
  projectCategorySchema,
  type PageInput,
} from '../../../content/template';
import type { ContentCandidate } from '../../../tools/content-search';
import type {
  GitHubRepo,
  ReleaseInfo,
  RepoOptions,
} from '../../../github/repo';
import type { Logger, ModelUsage, ReportEntry } from '../../../shared/lib/types';
import type {
  GenerateObjectLike,
  ProviderOptions,
} from '../../../engines/generation/lib/types';
import type { ProjectCategory } from '../../../../../lib/categories';

/**
 * Draft page produced by the create agent (LLM output).
 *
 * The agent only supplies the human-authored content; the deterministic code
 * fills in the date, the media file paths, the source link and the project URL.
 */
export const createDraftSchema = z.object({
  /** Project name used as the page title. */
  title: z.string().min(1),

  /** One or two sentences for the page frontmatter. */
  description: z.string().min(1),

  /** Category from the controlled vocabulary (e.g. `game`, `app`, `tool`). */
  category: projectCategorySchema,

  /** Kebab-case slug derived from the project name. */
  slug: z.string().min(1),

  /**
   * Canonical link to the project (repository, store page or official site),
   * when the post or README provides one.
   */
  project_url: z.string().optional(),

  /**
   * Ordered `## <heading>` sections of the page body. `Description` and
   * `Setup guide` are required; at most {@link MAX_PAGE_SECTIONS} are allowed.
   */
  sections: pageSectionsSchema,

  /** Image URLs chosen from the post images (may be empty). */
  media: z.array(z.string()).default([]),

  /**
   * Tags of the page (2–5). Prefer known tags from the vocabulary; new tags
   * are allowed and are folded into `TAG_VOCABULARY` over time. Never use a
   * category name as a tag.
   */
  tags: z
    .array(z.string().min(1).max(40).transform(normalizeTag))
    .min(2)
    .max(5)
    .optional(),
});

export type CreateDraft = z.infer<typeof createDraftSchema>;

/** Research context gathered deterministically before the LLM call. */
export interface CreateContext {
  /** Repository resolved from the post (or `null`). */
  repo: GitHubRepo | null;

  /** Raw README of the repository (or `null`). */
  readme: string | null;

  /** Latest release of the repository (or `null`). */
  release: ReleaseInfo | null;

  /**
   * Every repository linked from the post, in link order. Lets the agent know
   * which alternatives existed when several links (e.g. an upstream project
   * and a dual-screen fork) were present. Omitted when nothing was resolved.
   */
  candidates?: GitHubRepo[];

  /**
   * Whether the repository was chosen deterministically (`none`) or by the
   * LLM arbiter (`llm`) when the top-2 candidates were not clearly separated.
   */
  arbitration?: 'none' | 'llm';
}

export type { MediaPlanItem };

/** Result of the create agent. */
export interface CreateResult {
  /** Resolved page slug. */
  slug: string;

  /** Raw draft returned by the model. */
  draft: CreateDraft;

  /** Research context used to build the page. */
  context: CreateContext;

  /** Validated page input ready for `renderPage`. */
  page: PageInput;

  /** Rendered `index.md` document. */
  markdown: string;

  /** Media files to download for the page. */
  media: MediaPlanItem[];
}

/** Options accepted by the create agent. */
export interface CreateOptions {
  /** Structured logger for progress output (defaults to a stdout logger). */
  logger?: Logger;

  /** Pre-built language model (used by tests / callers). */
  model?: LanguageModel;

  /** OpenRouter provider settings override. */
  provider?: ProviderOptions;

  /** Injected structured generator (used by tests). */
  generate?: GenerateObjectLike;

  /** Number of self-repair attempts on invalid output (defaults to `2`). */
  maxRepairAttempts?: number;

  /** Called after every model call with its token usage. */
  onUsage?: (usage: ModelUsage) => void;

  /** GitHub request options (token, fetch, retries). */
  repoOptions?: RepoOptions;

  /**
   * Model id of the repo-selection LLM arbiter. Defaults to
   * `resolveModel('match')`.
   */
  repoModel?: string;

  /**
   * Whether to run the repo-selection LLM arbiter for ambiguous candidates
   * (default `true`). Disabling saves tokens at the cost of deterministic
   * selection in disputed cases.
   */
  arbitration?: boolean;

  /**
   * Gap threshold for the top-2 score difference at which the arbiter runs.
   * Defaults to {@link DEFAULT_ARBITRATION_GAP}.
   */
  arbitrationGap?: number;

  /** Pre-gathered research context; when provided the network is not used. */
  context?: CreateContext;

  /** Timestamp used for the page date (defaults to now). */
  now?: Date;

  /**
   * Category resolved by the category agent. When provided, it takes
   * precedence over the category the model put in the draft, so the page is
   * filed under the deterministic decision.
   */
  categoryOverride?: ProjectCategory;

  /** Pre-loaded content index used to reconcile the slug (used by tests). */
  contentIndex?: readonly ContentCandidate[];

  /** Content directory override used to reconcile the slug. */
  contentDir?: string;
}

/** Options accepted by {@link createCreateAgent}. */
export interface CreateAgentOptions {
  /** Structured logger shared by every call (per-call options take precedence). */
  logger?: Logger;
}

/** Create agent: generates a new project page from a post. */
export interface CreateAgent {
  /** Generate a new project page for a post. */
  createPage(entry: ReportEntry, options?: CreateOptions): Promise<CreateResult>;
}

/** Input accepted by {@link buildCreatePageInput}. */
export interface BuildCreatePageInputArgs {
  /** Draft returned by the model. */
  draft: CreateDraft;

  /** Source post. */
  entry: ReportEntry;

  /** Research context. */
  context: CreateContext;

  /** Selected image URLs (already reconciled with the post). */
  mediaUrls: readonly string[];

  /** Resolved page slug. */
  slug: string;

  /** Timestamp used for the page date. */
  now: Date;
}
