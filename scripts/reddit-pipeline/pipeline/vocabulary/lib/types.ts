/** Options accepted by {@link updateTagVocabulary}. */
export interface UpdateTagVocabularyOptions {
  /** Path of the repository-root `lib/tags.ts` (defaults to the real file). */
  tagsPath?: string;

  /** Injected file reader (used by tests). */
  readFile?: (path: string) => string;

  /** Injected file writer (used by tests). */
  writeFile?: (path: string, content: string) => void;
}

/** Result of {@link updateTagVocabulary}. */
export interface UpdateTagVocabularyResult {
  /** Tags that were actually added to `TAG_VOCABULARY`. */
  added: string[];
}
