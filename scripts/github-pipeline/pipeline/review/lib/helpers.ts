import {
  GITHUB_REVIEW_FILE,
  GITHUB_REVIEW_MARKDOWN_FILE,
} from '../../../shared/lib/constants';
import { fileExists, readTextFile, writeTextFile } from '../../../../reddit-pipeline/shared/lib/fs';
import { createLogger } from '../../../../reddit-pipeline/shared/lib/logger';
import {
  emptyReviewLedger,
  loadReviewLedger as loadRedditReviewLedger,
  markReviewApproved,
  markReviewFailed,
  markReviewRejected,
  mergeReviewPosts,
  pruneReviewLedger,
  type LoadReviewOptions,
  type PruneReviewOptions,
  type ReviewCandidate,
  type ReviewLedger,
  type ReviewMutationOptions,
  type ReviewPost,
} from '../../../../reddit-pipeline/pipeline/review';
import type { Logger } from '../../../../reddit-pipeline/shared/lib/types';

export {
  emptyReviewLedger,
  markReviewApproved,
  markReviewFailed,
  markReviewRejected,
  mergeReviewPosts,
  pruneReviewLedger,
};
export type {
  LoadReviewOptions,
  PruneReviewOptions,
  ReviewCandidate,
  ReviewLedger,
  ReviewMutationOptions,
  ReviewPost,
};

/** Options accepted by {@link saveReviewLedger}. */
export interface SaveReviewOptions {
  /** Ledger JSON path (defaults to `GITHUB_REVIEW_FILE`). */
  path?: string;

  /** Ledger Markdown path (defaults to `GITHUB_REVIEW_MARKDOWN_FILE`). */
  markdownPath?: string;

  /** Structured logger. */
  logger?: Logger;
}

/**
 * Read the GitHub review ledger from disk. A missing file yields an empty
 * ledger; a present but malformed file throws, so a corrupted ledger is not
 * silently reset.
 */
export async function loadReviewLedger(
  options: LoadReviewOptions = {},
): Promise<ReviewLedger> {
  return await loadRedditReviewLedger({
    ...(options.path !== undefined ? { path: options.path } : {}),
  });
}

/** Render a ledger section with a custom bullet renderer. */
function appendSection(
  lines: string[],
  heading: string,
  projects: readonly ReviewPost[],
  render: (project: ReviewPost) => string,
): void {
  lines.push(`## ${heading} (${projects.length})`);
  lines.push('');
  if (projects.length === 0) {
    lines.push('_None._');
    lines.push('');
    return;
  }
  for (const project of projects) {
    lines.push(`- ${render(project)}`);
    if (project.status === 'pending' && project.error !== undefined) {
      lines.push(`  - error: ${project.error}`);
    }
  }
  lines.push('');
}

/**
 * Render the ledger as a human-readable Markdown document with Pending /
 * Approved / Rejected sections. The Pending section ends with a
 * ready-to-copy `/approved owner/repo ...` line.
 */
export function formatReviewMarkdown(ledger: ReviewLedger): string {
  const pending = ledger.posts.filter((post) => post.status === 'pending');
  const approved = ledger.posts.filter((post) => post.status === 'approved');
  const rejected = ledger.posts.filter((post) => post.status === 'rejected');
  const lines: string[] = [];

  lines.push('# GitHub pipeline review');
  lines.push('');
  lines.push(
    `> Pending: ${pending.length} · Approved: ${approved.length} · ` +
      `Rejected: ${rejected.length}`,
  );
  lines.push('');

  appendSection(
    lines,
    'Pending',
    pending,
    (project) =>
      `\`${project.id}\` — ${project.title} — [source](${project.permalink})`,
  );

  if (pending.length > 0) {
    lines.push('To approve, comment on this pull request:');
    lines.push('');
    lines.push('```');
    lines.push(`/approved ${pending.map((post) => post.id).join(' ')}`);
    lines.push('```');
    lines.push('');
  }

  appendSection(
    lines,
    'Approved',
    approved,
    (project) =>
      `\`${project.id}\`${
        project.slug !== undefined ? ` → \`${project.slug}\`` : ''
      } — ${project.title} — [source](${project.permalink})`,
  );

  appendSection(
    lines,
    'Rejected',
    rejected,
    (project) =>
      `\`${project.id}\` — ${project.title} — [source](${project.permalink})`,
  );

  return `${lines.join('\n').trimEnd()}\n`;
}

/**
 * Serialize the ledger to JSON and Markdown and write both to disk. Returns
 * the JSON path.
 */
export async function saveReviewLedger(
  ledger: ReviewLedger,
  options: SaveReviewOptions = {},
): Promise<string> {
  const path = options.path ?? GITHUB_REVIEW_FILE;
  const markdownPath = options.markdownPath ?? GITHUB_REVIEW_MARKDOWN_FILE;
  const logger = options.logger ?? createLogger();
  await writeTextFile(path, `${JSON.stringify(ledger, null, 2)}\n`);
  await writeTextFile(markdownPath, formatReviewMarkdown(ledger));
  logger.info('review ledger written', {
    path,
    markdownPath,
    projects: ledger.posts.length,
  });
  return path;
}

/** Ensure the ledger helpers see the same file layout as the reddit pipeline. */
export { fileExists, readTextFile };
