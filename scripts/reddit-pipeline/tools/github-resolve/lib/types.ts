import type { LanguageModel } from 'ai';
import { z } from 'zod';

import type { GenerateObjectLike, ProviderOptions } from '../../../engines/generation/lib/types';
import type { GitHubRepo, RepoOptions } from '../../../github/repo';
import type { Logger, ModelUsage } from '../../../shared/lib/types';

/**
 * Metadata of a single GitHub link extracted from the post. Keeps the signals
 * that were lost in `parseRepoRef`: the link path (`/releases/tag/dev-1`), the
 * markdown label (`[hakuX DS dev-1]`) and the surrounding post text.
 */
export interface RepoLinkMeta {
  /** Original URL from the post (with the path, e.g. `/releases/tag/dev-1`). */
  url: string;

  /** Path after `github.com/<owner>/<repo>`; `''` for the repository root. */
  path: string;

  /** Markdown label of the link `[label](url)`; `''` when the link has no label. */
  label: string;

  /** Sentence from `selftext` containing the link (truncated). */
  context: string;

  /** Order of the link in the post (0 = external URL, then selftext). */
  order: number;
}

/** Candidate with accumulated deterministic scoring signals. */
export interface RepoCandidate {
  /** Repository resolved from the link. */
  repo: GitHubRepo;

  /** Metadata of the link the repository was resolved from. */
  link: RepoLinkMeta;

  /** Deterministic score. */
  score: number;

  /** Human-readable reasons for the score (logging and the arbiter prompt). */
  reasons: string[];

  /** Repository README read for scoring (reused). */
  readme: string | null;
}

/** Indicates how the winner was chosen. */
export type ArbitrationMethod = 'none' | 'llm';

/** Result of selecting a repository for the post. */
export interface SelectRepoResult {
  /** Winner; `null` when nothing matched. */
  repo: GitHubRepo | null;

  /** Winner's README (or `null`), read once. */
  readme: string | null;

  /** All candidates in their original order (for the create/update prompt). */
  candidates: GitHubRepo[];

  /** Whether the LLM arbiter was invoked. */
  arbitration: ArbitrationMethod;
}

/** Options of the {@link selectRepository} function. */
export interface SelectRepoOptions {
  /** GitHub request options (token, fetch, retries). */
  repoOptions?: RepoOptions;

  /** Pre-built language model for the arbitration call. */
  model?: LanguageModel;

  /**
   * Model id override for the arbiter. Defaults to `resolveModel('match')`
   * (the arbiter classifies repository candidates, like the match agent).
   */
  repoModel?: string;

  /** OpenRouter provider settings override (builds the fallback arbiter model). */
  provider?: ProviderOptions;

  /** Injected structured generator (used by tests). */
  generate?: GenerateObjectLike;

  /** Self-repair attempts after the first invalid arbiter output. */
  maxRepairAttempts?: number;

  /** Called after every model call with its token usage. */
  onUsage?: (usage: ModelUsage) => void;

  /** Structured logger for progress output. */
  logger?: Logger;

  /**
   * Maximum top-2 score difference at which the LLM arbiter runs.
   * Defaults to {@link DEFAULT_ARBITRATION_GAP}.
   */
  arbitrationGap?: number;

  /** Whether to run the LLM arbiter at all (default `true`). */
  arbitration?: boolean;
}

/** LLM arbiter response schema: repository choice and confidence. */
export const repoChoiceSchema = z.object({
  /** `fullName` of the chosen repository (`owner/repo`) or `__none__`. */
  choice: z.string(),
  /** Model confidence in the choice (0..1). */
  confidence: z.number().min(0).max(1),
});

export type RepoChoice = z.infer<typeof repoChoiceSchema>;