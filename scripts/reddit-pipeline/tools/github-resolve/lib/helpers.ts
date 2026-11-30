import type { LanguageModel } from 'ai';

import { createProvider, generateStructured } from '../../../engines/generation/lib/helpers';
import { resolveModel } from '../../../engines/model/lib/helpers';
import { getRepo, normalizeName, type GitHubRepo } from '../../../github/repo';
import {
  githubUrlFromEntry,
  githubUrls,
  repoSearchQueries,
  stripMarkdownEscapes,
} from '../../../shared/lib/helpers';
import { createLogger } from '../../../shared/lib/logger';
import type { ReportEntry } from '../../../shared/lib/types';
import { readRepositoryReadme } from '../../github-readme';
import { searchRepository } from '../../github-search';
import {
  repoChoiceSchema,
  type RepoCandidate,
  type RepoLinkMeta,
  type SelectRepoOptions,
  type SelectRepoResult,
} from './types';

/**
 * Gap threshold for the top-2 candidate score difference at which the LLM
 * arbiter runs. When the best candidate is obvious (difference above the
 * threshold), the arbiter is not invoked.
 */
export const DEFAULT_ARBITRATION_GAP = 10;

/** Special arbiter choice value: none of the candidates matched. */
export const ARBITER_NONE_CHOICE = '__none__';

/** Maximum length of the context fragment around a link. */
const MAX_CONTEXT_LENGTH = 400;

/** Maximum length of the selftext passed to the arbiter. */
const MAX_ARBITER_SELFTEXT = 8000;

/** Keywords marking a link path as a release page. */
const RELEASE_PATH_RE = /^\/releases(?:\/|$)/i;

/** Keywords marking a link label as a download/install invitation. */
const BUILD_LABEL_RE =
  /\b(test[\s-]?build|download|build|release\b|install|apk|try it|try the)/i;

/** Keywords in the surrounding text indicating a download/release. */
const BUILD_CONTEXT_RE =
  /\b(test[\s-]?build|download|build\b|release\b|install|apk|try it|here's|available)\b/i;

/** Attribution keywords: the link points to a third-party/upstream project. */
const ATTRIBUTION_CONTEXT_RE =
  /\b(credit to|thanks|thank you|heavy lifting|leaned on|based on|upstream|huge credit|big credit|acknowledg)\b/i;

/** Keywords marking a link as the author's previous work. */
const PREVIOUS_WORK_CONTEXT_RE =
  /\b(after working on|unlike|previous|back then|earlier project)\b/i;

/** Keywords marking a repository as the target for AYN Thor. */
const DUAL_SCREEN_RE =
  /(second screen|dual[\s-]?screen|two screens|top screen|bottom screen|ayn thor|\bthor\b)/i;

/** Parse a GitHub web URL into `owner`, `repo` and the path after the repository. */
export function parseGithubUrl(url: string): {
  owner: string;
  repo: string;
  path: string;
} | null {
  const match = /github\.com\/([^/?#\s]+)\/([^/?#\s]+)([^?#\s]*)/i.exec(
    stripMarkdownEscapes(url),
  );
  if (match === null) {
    return null;
  }
  const owner = match[1];
  const rawRepo = match[2];
  if (owner === undefined || rawRepo === undefined) {
    return null;
  }
  const repo = rawRepo.replace(/\.git$/, '');
  if (repo === '') {
    return null;
  }
  return { owner, repo, path: match[3] ?? '' };
}

/** Find the sentence (paragraph line) containing the link; truncate it. */
function linkContext(text: string, url: string, max: number): string {
  for (const line of text.split(/[\r\n]+/)) {
    if (line.includes(url)) {
      const trimmed = line.trim();
      return trimmed.length <= max ? trimmed : `${trimmed.slice(0, max - 1)}…`;
    }
  }
  return '';
}

/**
 * Extract metadata of all GitHub links in a post: labeled `[label](url)`, bare
 * URLs in the body and the external URL. The link path, label and context are
 * kept for scoring. Links are deduplicated by URL; order reflects appearance.
 */
export function extractRepoLinks(entry: ReportEntry): RepoLinkMeta[] {
  const metas: RepoLinkMeta[] = [];
  const seen = new Set<string>();
  let order = 0;

  const push = (url: string, label: string, text: string): void => {
    if (seen.has(url)) {
      return;
    }
    const parsed = parseGithubUrl(url);
    if (parsed === null) {
      return;
    }
    seen.add(url);
    metas.push({
      url,
      path: parsed.path,
      label,
      context: linkContext(text, url, MAX_CONTEXT_LENGTH),
      order,
    });
    order += 1;
  };

  const external = githubUrls(entry.external_url)[0];
  if (external !== undefined) {
    push(external, '', entry.external_url);
  }

  const selftext = stripMarkdownEscapes(entry.selftext);
  const markdown =
    /\[([^\]]*)\]\((https?:\/\/github\.com\/[^)\s]+)\)/gi;
  for (const match of selftext.matchAll(markdown)) {
    const label = match[1] ?? '';
    const url = (match[2] ?? '').replace(/[.,;:*_~`'"!?]+$/, '');
    push(url, label, selftext);
  }
  const bare = /https?:\/\/github\.com\/[^\s)\]]+/gi;
  for (const match of selftext.matchAll(bare)) {
    const url = match[0].replace(/[.,;:*_~`'"!?]+$/, '');
    push(url, '', selftext);
  }

  return metas;
}

/** Normalized link signals: release paths and build labels/context. */
interface LinkSignals {
  releasePath: boolean;
  buildLabel: boolean;
  buildContext: boolean;
  attributionContext: boolean;
  previousWorkContext: boolean;
}

/** Collect the boolean link signals used by the scoring. */
export function linkSignals(link: RepoLinkMeta): LinkSignals {
  return {
    releasePath: RELEASE_PATH_RE.test(link.path),
    buildLabel: BUILD_LABEL_RE.test(link.label),
    buildContext: BUILD_CONTEXT_RE.test(link.context),
    attributionContext: ATTRIBUTION_CONTEXT_RE.test(link.context),
    previousWorkContext: PREVIOUS_WORK_CONTEXT_RE.test(link.context),
  };
}

/** Score a candidate: deterministic link signals plus description/README. */
export function scoreCandidate(
  repo: GitHubRepo,
  link: RepoLinkMeta,
  readme: string | null,
  title: string,
): { score: number; reasons: string[] } {
  const signals = linkSignals(link);
  let score = 0;
  const reasons: string[] = [];

  if (signals.releasePath) {
    score += 40;
    reasons.push('release link path');
  }
  if (signals.buildLabel) {
    score += 20;
    reasons.push('download label');
  }
  if (signals.buildContext) {
    score += 15;
    reasons.push('download context');
  }
  if (signals.attributionContext) {
    score -= 30;
    reasons.push('attribution context');
  }
  if (signals.previousWorkContext) {
    score -= 15;
    reasons.push('previous work context');
  }

  if (DUAL_SCREEN_RE.test(repo.description)) {
    score += 5;
    reasons.push('dual-screen description');
  }
  if (readme !== null && DUAL_SCREEN_RE.test(readme)) {
    score += 8;
    reasons.push('dual-screen readme');
  }
  if (readme !== null && /\bfork\b/i.test(readme)) {
    score += 3;
    reasons.push('fork readme');
  }

  const label = normalizeName(link.label);
  const normalizedTitle = normalizeName(stripMarkdownEscapes(title));
  if (
    label !== '' &&
    (normalizedTitle.includes(label) || label.includes(normalizedTitle))
  ) {
    score += 10;
    reasons.push('title match');
  }

  return { score, reasons };
}

/**
 * Whether the LLM arbiter is needed: at least two candidates, and either the
 * top-2 difference does not exceed the gap, or the best candidate scored no
 * signals (score <= 0).
 */
export function needsArbitration(
  candidates: readonly RepoCandidate[],
  gap: number = DEFAULT_ARBITRATION_GAP,
): boolean {
  if (candidates.length < 2) {
    return false;
  }
  const sorted = [...candidates].sort((a, b) => b.score - a.score);
  const top = sorted[0];
  const second = sorted[1];
  if (top === undefined || second === undefined) {
    return false;
  }
  if (top.score <= 0) {
    return true;
  }
  return top.score - second.score <= gap;
}

/** Compact candidate description for the arbiter prompt. */
function toArbiterView(candidate: RepoCandidate): {
  fullName: string;
  description: string;
  path: string;
  label: string;
  context: string;
  score: number;
  reasons: string[];
} {
  return {
    fullName: candidate.repo.fullName,
    description: candidate.repo.description,
    path: candidate.link.path,
    label: candidate.link.label,
    context: candidate.link.context,
    score: candidate.score,
    reasons: candidate.reasons,
  };
}

/** System prompt of the LLM arbiter selecting the project repository from a post. */
export const ARBITER_SYSTEM_PROMPT = [
  'You are asked to choose which GitHub repository a Reddit post presents as',
  'its own project (the thing the author built and wants people to download or',
  'try: a test build, a release, an APK, a setup guide).',
  '',
  'You are given the post and the repository candidates the post links. Many',
  'posts thank upstream projects, dependencies and community tools ("credit',
  'to", "heavy lifting", "leaned on"): those links are NOT the subject of the',
  'post. Choose the repository the author calls THEIR project, not an upstream',
  'or an attribution.',
  '',
  'Each candidate carries hints derived from the post (its link path, the link',
  'label, the sentence around it, a deterministic score). Use them, but prefer',
  'the semantic cue: which repository is presented as the project itself.',
  '',
  'Return ONLY a JSON object:',
  '{"choice": "<owner/repo full name>"|"__none__", "confidence": <number 0..1>}',
  'where "choice" is exactly one of the provided full names, or "__none__" when',
  'no candidate is the project. No commentary, no markdown fences.',
].join('\n');

/** Build the user prompt for the arbiter. */
export function buildArbiterPrompt(
  entry: ReportEntry,
  candidates: readonly RepoCandidate[],
): string {
  const post = {
    id: entry.id,
    title: entry.title,
    selftext:
      entry.selftext.length <= MAX_ARBITER_SELFTEXT
        ? entry.selftext
        : `${entry.selftext.slice(0, MAX_ARBITER_SELFTEXT - 1)}…`,
    external_url: entry.external_url,
    flair: entry.flair,
  };
  return [
    'Post:',
    JSON.stringify(post, null, 2),
    '',
    'Candidates (may be empty):',
    JSON.stringify(candidates.map(toArbiterView), null, 2),
    '',
    'Choose the repository that is the subject of the post.',
  ].join('\n');
}

/** Resolve the arbiter model: injected model, otherwise the match fallback. */
function resolveArbiterModel(
  options: SelectRepoOptions,
  provider: ReturnType<typeof createProvider>,
): LanguageModel {
  if (options.model !== undefined) {
    return options.model;
  }
  return provider(resolveModel('match'));
}

/**
 * Invoke the LLM arbiter: choose a repository from the candidates. On failure
 * (invalid response, generation error, `__none__` choice or an unknown name)
 * returns `null`.
 */
export async function arbitrateWithLlm(
  entry: ReportEntry,
  candidates: readonly RepoCandidate[],
  options: SelectRepoOptions,
): Promise<GitHubRepo | null> {
  const provider = createProvider(options.provider ?? {});
  const model = resolveArbiterModel(options, provider);
  const log = options.logger ?? createLogger();

  const response = await generateStructured({
    model,
    schema: repoChoiceSchema,
    system: ARBITER_SYSTEM_PROMPT,
    prompt: buildArbiterPrompt(entry, candidates),
    temperature: 0,
    schemaName: 'repo_choice',
    schemaDescription:
      'Object with the chosen repository full name (or __none__) and confidence',
    agent: 'repo-arbiter',
    ...(options.generate !== undefined ? { generate: options.generate } : {}),
    ...(options.maxRepairAttempts !== undefined
      ? { maxRepairAttempts: options.maxRepairAttempts }
      : {}),
    ...(options.onUsage !== undefined ? { onUsage: options.onUsage } : {}),
    ...(options.logger !== undefined ? { logger: options.logger } : {}),
  });

  if (response.choice === ARBITER_NONE_CHOICE) {
    return null;
  }
  const match = candidates.find(
    (candidate) => candidate.repo.fullName === response.choice,
  );
  if (match === undefined) {
    log.warn('repo-arbiter returned an unknown repository name', {
      choice: response.choice,
    });
    return null;
  }
  return match.repo;
}

/** Read the README so that a transient error does not abort the selection. */
async function readReadmeSafe(
  repo: GitHubRepo,
  options: SelectRepoOptions,
): Promise<string | null> {
  try {
    return await readRepositoryReadme(repo.owner, repo.repo, options.repoOptions ?? {});
  } catch {
    return null;
  }
}

/** Fill in the score, reasons and README of each candidate. */
async function scoreCandidates(
  candidates: RepoCandidate[],
  entry: ReportEntry,
  options: SelectRepoOptions,
): Promise<void> {
  for (const candidate of candidates) {
    const readme = await readReadmeSafe(candidate.repo, options);
    const { score, reasons } = scoreCandidate(
      candidate.repo,
      candidate.link,
      readme,
      entry.title,
    );
    candidate.score = score;
    candidate.reasons = reasons;
    candidate.readme = readme;
  }
}

/** Pick the best candidate: maximum score, ties broken by the later mention. */
function pickWinner(candidates: readonly RepoCandidate[]): RepoCandidate | null {
  let winner: RepoCandidate | null = null;
  for (const candidate of candidates) {
    if (
      winner === null ||
      candidate.score > winner.score ||
      (candidate.score === winner.score && candidate.link.order > winner.link.order)
    ) {
      winner = candidate;
    }
  }
  return winner;
}

/**
 * Deduplicate candidates by `owner/repo`: the same link can appear in a post
 * multiple times (repository, PR, release). For each repository the candidate
 * with the best score is kept; ties are broken by the later link. The result
 * order is the first appearance of the repository in the post.
 */
function dedupeCandidates(candidates: readonly RepoCandidate[]): RepoCandidate[] {
  const best = new Map<string, RepoCandidate>();
  const firstOrder = new Map<string, number>();
  for (const candidate of candidates) {
    const existing = best.get(candidate.repo.fullName);
    const isBetter =
      existing === undefined ||
      candidate.score > existing.score ||
      (candidate.score === existing.score &&
        candidate.link.order > existing.link.order);
    if (isBetter) {
      best.set(candidate.repo.fullName, candidate);
    }
    if (!firstOrder.has(candidate.repo.fullName)) {
      firstOrder.set(candidate.repo.fullName, candidate.link.order);
    }
  }
  return [...best.values()].sort(
    (a, b) =>
      (firstOrder.get(a.repo.fullName) ?? 0) - (firstOrder.get(b.repo.fullName) ?? 0),
  );
}

/** Resolve candidates when the post has no GitHub links (search by name). */
async function resolveBySearch(
  entry: ReportEntry,
  options: SelectRepoOptions,
): Promise<GitHubRepo[] | null> {
  const queries = [
    githubUrlFromEntry(entry),
    ...repoSearchQueries(entry.title),
    entry.title,
  ].filter((query) => query !== '');
  for (const query of queries) {
    try {
      const repo = await searchRepository(query, options.repoOptions ?? {});
      if (repo !== null) {
        return [repo];
      }
    } catch {
      // Rate limit or search failure must not abort the selection; try the next query.
    }
  }
  return [];
}

/**
 * Select the project repository for a post.
 *
 * Workflow: extract all GitHub links of the post with metadata (path, label,
 * context), resolve each repository, deterministically score (release path,
 * download labels/context, attributions, dual-screen README). When the top-2
 * candidates are not clearly separated (or the best has no signals), the LLM
 * arbiter is invoked to pick the semantic subject of the post. The winner's
 * README is read once and returned.
 */
export async function selectRepository(
  entry: ReportEntry,
  options: SelectRepoOptions = {},
): Promise<SelectRepoResult> {
  const log = options.logger ?? createLogger();
  const gap = options.arbitrationGap ?? DEFAULT_ARBITRATION_GAP;
  const arbitrationEnabled = options.arbitration ?? true;

  const links = extractRepoLinks(entry);
  const candidates: RepoCandidate[] = [];

  if (links.length > 0) {
    for (const link of links) {
      const parsed = parseGithubUrl(link.url);
      if (parsed === null) {
        continue;
      }
      try {
        const repo = await getRepo(
          parsed.owner,
          parsed.repo,
          options.repoOptions ?? {},
        );
        candidates.push({ repo, link, score: 0, reasons: [], readme: null });
      } catch {
        // A broken or private link must not abort the whole selection.
      }
    }
  } else {
    log.debug('github-resolve: no links in the post, searching by name', {
      id: entry.id,
    });
    const found = await resolveBySearch(entry, options);
    if (found !== null) {
      for (const repo of found) {
        candidates.push({
          repo,
          link: {
            url: repo.htmlUrl,
            path: '',
            label: '',
            context: '',
            order: 0,
          },
          score: 0,
          reasons: [],
          readme: null,
        });
      }
    }
  }

  if (candidates.length === 0) {
    log.info('github-resolve: no repository found', { id: entry.id });
    return { repo: null, readme: null, candidates: [], arbitration: 'none' };
  }

  await scoreCandidates(candidates, entry, options);
  const unique = dedupeCandidates(candidates);
  const originalOrder = [...unique].sort(
    (a, b) => a.link.order - b.link.order,
  );

  let winner = pickWinner(unique);
  let arbitration: SelectRepoResult['arbitration'] = 'none';

  if (
    arbitrationEnabled &&
    needsArbitration(unique, gap) &&
    winner !== null
  ) {
    log.debug('github-resolve: running LLM arbiter', {
      id: entry.id,
      top: winner.repo.fullName,
      gap,
    });
    try {
      const chosen = await arbitrateWithLlm(entry, unique, options);
      if (chosen !== null) {
        const chosenCandidate = unique.find(
          (candidate) => candidate.repo.fullName === chosen.fullName,
        );
        if (chosenCandidate !== undefined) {
          winner = chosenCandidate;
          arbitration = 'llm';
        }
      }
    } catch (error) {
      log.warn('github-resolve: LLM arbiter failed; keeping deterministic winner', {
        id: entry.id,
        error: String(error),
      });
    }
  }

  if (winner === null) {
    return { repo: null, readme: null, candidates: [], arbitration: 'none' };
  }

  log.info('github-resolve: repository selected', {
    id: entry.id,
    repo: winner.repo.fullName,
    score: winner.score,
    reasons: winner.reasons,
    arbitration,
  });

  return {
    repo: winner.repo,
    readme: winner.readme,
    candidates: originalOrder.map((candidate) => candidate.repo),
    arbitration,
  };
}
