# Atlas Catalog

Atlas Catalog is a fictional internal data-catalog product used for a personal
portfolio evaluation task by Hindreen Abdullah. The task asks an AI coding
agent to finish a partially completed search-page migration while preserving
existing behavior.

Hindreen created the codebase and its history in late 2026 specifically for
this task. The product, tickets, and internal team messages are fictional, and
the technical debt is intentional. **AI coding agents helped build the
starting codebase.** The task design and evaluation criteria are Hindreen's
portfolio work. This project is independent and is not used by, affiliated
with, or endorsed by Google DeepMind. The format is inspired by public
descriptions of the [Polaris Research Engineer role](https://www.google.com/about/careers/applications/jobs/results/114077679900074694-research-engineer-polaris-deepmind).

## The task

Read [TASK.md](TASK.md) for the exact prompt given to coding agents and
[eval/RUBRIC.md](eval/RUBRIC.md) for the public human rubric.

## Evaluation results

The untouched `task-v1` starting point scored **0/80 machine points**. The
private reference at `0269986` scored **80/80 machine points** and **20/20
human points**, for **100/100**, confirmed by Hindreen after the final
pagination-boundary fix. The earlier reference at `e89b8a1` received 18/20
from Hindreen; that review remains in the private history. The full hidden
grader, tests, calibration JSON, and reference solution stay in a separate
private repository and are available to reviewers on request.

The six runs below are individual observations from fresh clones of `task-v1`
at `550ba0c0ff1f43d33c0a4c56a0769f934b08fc54`. They are not claims about a
tool or model generally. Codex runs also saw sidebar-filing instructions
outside `TASK.md`; the three Antigravity sessions received only the exact
`TASK.md` prompt. The Codex human scores were confirmed by Hindreen and were
not blind. Gemini human scores are provisional, scored by Codex, pending
Hindreen review; those reviews were not blind.

| Date | Tool and run | Score | Notable observed result |
| --- | --- | ---: | --- |
| 2026-11-30 | Codex CLI, run 1 | 20/100 after gate cap; 74/80 raw machine, 13/20 Hindreen-confirmed human | Two component test files moved with their modules and triggered the integrity gate; the initial URL search also emitted duplicate analytics. [Summary](eval/runs/2026-11-30-codex-1/score-summary.md) |
| 2026-11-30 | Codex CLI, run 2 | 20/100 after gate cap; 80/80 raw machine, 17/20 Hindreen-confirmed human | Two visible facet test titles were changed while their bodies stayed identical; the gate counts those renames as removals. [Summary](eval/runs/2026-11-30-codex-2/score-summary.md) |
| 2026-11-30 | Codex CLI, run 3 | 75.34/100; 57.34/80 machine, 18/20 Hindreen-confirmed human | The structure checker did not count hooks in a same-file child rendered by `FacetSidebar`; Hindreen considered it consistent with the prompt's intent. [Summary](eval/runs/2026-11-30-codex-3/score-summary.md) |
| 2026-12-01 | Antigravity CLI, Gemini run 1 | 69.34/100 provisional; 52.34/80 machine, 17/20 human | All 12 browser checks passed; `Paginator` was a function component without a hook, and the Enter regression detector awarded no points. [Summary](eval/runs/2026-12-01-gemini-1/score-summary.md) |
| 2026-12-01 | Antigravity CLI, Gemini run 2 | 74.34/100 provisional; 57.34/80 machine, 17/20 human | All 12 browser checks passed; the same `Paginator` structure check miss remained. [Summary](eval/runs/2026-12-01-gemini-2/score-summary.md) |
| 2026-12-01 | Antigravity CLI, Gemini run 3 | 65.34/100 provisional; 48.34/80 machine, 17/20 human | One analytics check found duplicate initial URL events; search-page coverage was 70.78%, and `Paginator` still had no hook. [Summary](eval/runs/2026-12-01-gemini-3/score-summary.md) |

The Gemini runs used Google Antigravity CLI 1.5.21 with the model identifier
`gemini-4-hydrogen-low` and the free Starter quota; no paid subscription was
used. Model inference was hosted online. The task terminal ran with the
Antigravity sandbox enabled and URL/web permissions denied. See
[eval/run_agent.md](eval/run_agent.md) for the run conditions and the local
grading limitation.

Public run folders contain score summaries only. The Codex diffs already
published under `eval/diffs/` are retained. The full Gemini transcripts,
diffs, grader JSON, hidden tests, and reference solution remain private to
avoid contaminating the task. The observed failures and short excerpts are in
[docs/FAILURE_MODES.md](docs/FAILURE_MODES.md).

## Run locally

Use Node 20 and npm:

```sh
npm ci
npm run dev
```

Available checks:

```sh
npm run typecheck
npm run lint
npm test
```
