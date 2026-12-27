import type { DecisionBackend } from '../../../reddit-pipeline/engines/decision';

/** Pipeline mode selected through the environment or the command line. */
export type PipelineMode = 'review' | 'full' | 'approve';

/** Per-agent decision backend configuration. */
export interface AgentBackendConfig {
  /** Backend of the filter agent (`llm` or `jev`). */
  filter: DecisionBackend;

  /** Backend of the match agent (`llm` or `jev`). */
  match: DecisionBackend;

  /** Backend of the category agent (`llm` or `jev`). */
  category: DecisionBackend;
}

/** Per-agent confidence threshold configuration. */
export interface AgentThresholdConfig {
  /** Jev probability threshold above which the filter agent keeps a project. */
  filter: number;

  /** Jev confidence threshold below which the match agent logs a warning. */
  match: number;

  /** Jev probability threshold above which the category decision is taken. */
  category: number;
}

/** Per-agent OpenRouter model configuration. */
export interface AgentModelsConfig {
  /** Model of the filter agent. */
  filter: string;

  /** Model of the match agent. */
  match: string;

  /** Model of the create agent. */
  create: string;

  /** Model of the update agent. */
  update: string;

  /** Model of the category agent. */
  category: string;
}

/** OpenRouter connection shared by the generation engine. */
export interface OpenRouterConfig {
  /** OpenRouter API key (empty string when unset). */
  apiKey: string;

  /** Optional OpenRouter-compatible base URL override. */
  baseUrl: string | undefined;

  /** Fallback model used when an agent model is not configured. */
  defaultModel: string;
}

/** Jev (System One) decision backend connection. */
export interface DecisionsConfig {
  /** Base URL of the OpenRouter-compatible decisions gateway. */
  baseUrl: string;

  /** Model used by the Jev backend. */
  model: string;
}

/** GitHub-specific pipeline settings. */
export interface GithubSettings {
  /** Lookback window in hours. */
  lookbackHours: number;

  /** Maximum number of projects per run (0 = unlimited). */
  maxProjects: number;

  /** Number of projects per LLM batch. */
  batchSize: number;

  /**
   * Minimum star count of a discovered repository; repositories with fewer
   * stars are dropped by the deterministic prefilter (`0` disables it).
   */
  minStars: number;

  /** Keyword queries of the repository search. */
  queries: readonly string[];

  /** When `true`, no content or media files are written. */
  dryRun: boolean;

  /** Whether agents may propose tags beyond the known vocabulary. */
  tagsAllowNew: boolean;

  /** Pipeline mode (`review`, `full` or `approve`). */
  mode: PipelineMode;
}

/** Configuration resolved from the environment by `loadConfig`. */
export interface AppConfig {
  /** OpenRouter connection of the generation engine. */
  openrouter: OpenRouterConfig;

  /** Jev (System One) decisions connection. */
  decisions: DecisionsConfig;

  /** Decision backend per agent. */
  backends: AgentBackendConfig;

  /** Confidence threshold per agent. */
  thresholds: AgentThresholdConfig;

  /** OpenRouter model per agent. */
  models: AgentModelsConfig;

  /** GitHub-specific pipeline settings. */
  github: GithubSettings;
}
