# GitHub Pipeline

The `scripts/github-pipeline` tooling discovers projects (games, apps, ports,
emulators, launchers, tools) for **dual-screen Android handhelds** — the AYN
Thor, the Retroid Pocket Duo, the Anbernic RG DDS — directly on GitHub, and
generates/updates project pages under `content/<slug>/index.md`.

It mirrors the `scripts/reddit-pipeline` architecture and reuses its agents,
engines and content machinery; only the discovery source and the filter agent
prompt are GitHub-specific.

## How discovery works

`GET /search/repositories` is queried once per keyword query
(`GITHUB_QUERIES`, defaulting to a built-in list covering the devices above)
with a `created:>=<date>` qualifier derived from the lookback window. Because
GitHub search only understands day-granularity dates, the results are
post-filtered client-side to hour precision. The results of all queries are
merged and de-duped by `full_name`.

Each repository is normalized into a synthetic report entry the reused stages
understand: `title` = repo name, `selftext` = description + topics,
`permalink`/`external_url` = the repository URL, `id` = `owner/repo`. The
`create` agent fetches the README, releases and other research on its own, as
it does for Reddit posts.

## Star prefilter

Before the LLM filter agent runs, a deterministic prefilter drops the
repositories with fewer stars than `GITHUB_MIN_STARS` (default: **10**,
`0` disables it; CLI: `--min-stars <n>`). Dropped repositories are recorded in
the run report with a `prefilter: <n> stars < <min>` reason, so the decision is
transparent. The prefilter is skipped in approve mode — an explicitly approved
repository is always processed.

## Modes

The pipeline supports the same modes as the reddit pipeline:

- **`review`** (default) — `discover → filter`; the relevant repositories are
  recorded in the review ledger (`plans/github-pipeline-review.json/.md`) and
  nothing is written to `content/`. The ledger Markdown ends with a
  ready-to-copy `/approved owner/repo ...` line.
- **`full`** — `discover → filter → match → create/update` (the full cycle).
- **`approve`** — fetch the `owner/repo` references given to `--approve` (no
  filter) and run `match → category → create/update`, then mark the ledger.

```bash
# Scan the default window and record the candidates in the ledger.
npm run github:pipeline

# Scan a wider window.
npm run github:pipeline -- --hours 168

# Full cycle without human approval (writes pages!).
npm run github:pipeline -- --mode full

# Approve the listed repositories (runs match → create/update).
npm run github:pipeline -- --approve owner/one,owner/two

# Custom keyword queries.
npm run github:pipeline -- --queries '"ayn thor";"retroid duo"'
```

## Configuration

Every option has a CLI flag and a `GITHUB_*` environment variable (see
`.env.example`): the window (`--hours` / `GITHUB_LOOKBACK_HOURS`), the project
limit (`--max-projects`), the batch size, the per-agent decision backends
(`--backend jev` / `GITHUB_<AGENT>_BACKEND`), the per-agent models
(`--model` / `GITHUB_<AGENT>_MODEL`) and thresholds.

The decision backends are the same as in the reddit pipeline: `llm` (batched
structured generation over OpenRouter) or `jev` (the System One backend at
`OPENROUTER_DECISIONS_BASE_URL` using `GITHUB_DECISIONS_MODEL`). The `create`
and `update` agents always use the generation engine.

Set `GITHUB_TOKEN` (shared with the reddit pipeline): the search endpoint is
limited to **10 requests per minute without a token** and 30 with one.

## Artifacts

- `plans/github-pipeline-report.json` / `.md` — the run report (per-project
  actions, usage and cost per agent);
- `plans/github-pipeline-review.json` / `.md` — the review ledger with
  pending/approved/rejected projects.

## Relationship to the reddit pipeline

The two pipelines are independent: they have separate ledgers, reports and
schedules, and deduplicate through the shared `match` agent (a repository
already covered by an existing page resolves to `UPDATE` of that page, so a
project announced on Reddit and then discovered on GitHub updates the same
slug instead of creating a duplicate).

## CI automation

Three GitHub Actions workflows mirror the reddit pipeline set:

- **`github-pipeline.yml`** — scheduled daily (06:30 UTC) or manually
  dispatched; runs the discovery in `review` mode by default, commits the
  review ledger to the long-lived `github-pipeline/auto` branch and opens or
  updates a pull request into `main` with the ledger and the run report.
  Repository variables (`GITHUB_LOOKBACK_HOURS`, `GITHUB_QUERIES`,
  `GITHUB_*_BACKEND`, `GITHUB_*_MODEL`, `GITHUB_*_THRESHOLD`, …) configure it;
  dispatch inputs override them.
- **`github-pipeline-approve.yml`** — comment
  `/approved <owner/repo> [<owner/repo> ...]` on the pipeline pull request to
  run `match → category → create/update` for those repositories and push the
  generated pages into the same pull request (write access required).
- **`github-pipeline-reject.yml`** — comment `/reject <slug> [<slug> ...]` to
  delete created pages / revert updated ones and mark the repositories
  `rejected` in the ledger.

The reddit workflows only react to their own `reddit-pipeline/auto` pull
request and the github workflows to `github-pipeline/auto`, so the two
`/approved` and `/reject` command sets never collide.

