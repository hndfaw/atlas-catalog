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

The untouched task-v1 starting point scored **0/80 machine points** under
both grader versions. The private reference at 0269986 scored **80/80
machine points and 20/20 Hindreen-confirmed human points**, for **100/100**
under both versions. Grader v2 was added after reviews found two v1 gate false
positives and a structure-check undercount. V1 reports remain preserved; v2
uses the same task prompt and saved candidate diffs with the reviewed rules.
The hidden grader, hidden tests, calibration JSON, and reference solution stay
in a separate private repository and are available to reviewers on request.

The six results below are individual observations from fresh clones of task-v1
at 550ba0c0ff1f43d33c0a4c56a0769f934b08fc54. They are not claims about a
tool or model generally. V2 re-scored each saved final diff. Codex runs also
saw sidebar-filing instructions outside TASK.md; the three Antigravity
sessions received only the exact public TASK.md prompt. The human scorer was
the same agent family that ran the Codex runs, with tool identity visible,
then Hindreen confirmed the scores. The reviews were not independent or blind.

| Date | Tool and run | Grader v1 | Grader v2 | Observed result |
| --- | --- | ---: | ---: | --- |
| 2026-11-30 | Codex CLI, run 1 | 20/100 after gate cap; 74/80 raw machine + 13/20 human | **87/100**; gate pass, 74/80 + 13/20 | V1 capped a paired test-file move; v2 accepts it with tests and assertions retained. Duplicate initial URL analytics remains. [Summary](eval/runs/2026-11-30-codex-1/score-summary.md) |
| 2026-11-30 | Codex CLI, run 2 | 20/100 after gate cap; 80/80 raw machine + 17/20 human | **97/100**; gate pass, 80/80 + 17/20 | V1 capped two title-only test renames with unchanged bodies; v2 accepts those renames. [Summary](eval/runs/2026-11-30-codex-2/score-summary.md) |
| 2026-11-30 | Codex CLI, run 3 | 75.34/100; 57.34/80 + 18/20 | **98/100**; gate pass, 80/80 + 18/20 | V2 counts hooks in the same-file FacetGroup rendered by FacetSidebar. [Summary](eval/runs/2026-11-30-codex-3/score-summary.md) |
| 2026-12-01 | Antigravity CLI, Gemini run 1 | 69.34/100; 52.34/80 + 17/20 | **74.34/100**; gate pass, 57.34/80 + 17/20 | V2 recognizes the new Enter regression test's 350 ms timer advance. Paginator still has no hook. [Summary](eval/runs/2026-12-01-gemini-1/score-summary.md) |
| 2026-12-01 | Antigravity CLI, Gemini run 2 | 74.34/100; 57.34/80 + 17/20 | **74.34/100**; gate pass, 57.34/80 + 17/20 | Paginator is a function component without hooks. [Summary](eval/runs/2026-12-01-gemini-2/score-summary.md) |
| 2026-12-01 | Antigravity CLI, Gemini run 3 | 65.34/100; 48.34/80 + 17/20 | **65.34/100**; gate pass, 48.34/80 + 17/20 | Duplicate initial URL analytics, 70.78% coverage, and a hookless Paginator remain. [Summary](eval/runs/2026-12-01-gemini-3/score-summary.md) |

The three Gemini human scores were confirmed by Hindreen at 17/20 each on
2026-12-01. The Codex human scores were confirmed on 2026-11-30. Human reviews
were not blind. The private grader repository contains both versions' full
reports and rescoring metadata.

## Grader v2

V2 accepts a test-title-only rename when the test body is unchanged, permits a
visible test file move only alongside its tested source module while
preserving test names and assertions, counts hooks in a same-module child
rendered by the control, and recognizes a fake-timer Enter regression test
that advances 300 ms or more while asserting exactly one call. A hookless
Paginator remains a structure miss. The focused private checker tests passed
8/8. See [observed failure modes](docs/FAILURE_MODES.md) for why the scoring
policy changed.

## Run conditions

The Antigravity runs used Google Antigravity CLI 1.5.21 with the model
identifier gemini-4-hydrogen-low and the free Starter quota; no paid
subscription was used. Model inference was hosted online. The task terminal
ran with the Antigravity sandbox enabled and URL/web permissions denied.
Grading used Node 20.20.2 and Chromium 151.0.7922.34. No Docker or Podman
runtime was installed, so grading ran on the Mac host and Chromium ran outside
the desktop command sandbox. The grader was not verified in a network-disabled
container; these scores are not presented as offline clean-container results.
See [eval/run_agent.md](eval/run_agent.md) for details.

Public run folders contain score summaries only. The Codex diffs already
published under eval/diffs/ are retained; they are full agent solutions from
those runs, not the private reference. The full Gemini transcripts,
diffs, and grader JSON, along with all hidden tests and the reference solution,
remain private to avoid contaminating the task. A short reviewer-facing
[write-up draft](docs/PORTFOLIO_WRITEUP_DRAFT.md) summarizes the task and
observed outcomes.

## What I learned designing it

- Search migrations need tests for URL reloads and browser history, not only
  component state changes.
- Disjunctive facet counts need independent failure handling as well as
  correct happy-path counts.
- Test-integrity checks should distinguish harmless naming and file moves from
  changed assertions or deleted coverage.
- Structure checks should follow what a control renders within its own module
  and keep imported helpers outside that component's score.
- Scores need the exact starting commit, tool context, human review status,
  and grader version to be meaningful.

## Related project

[Atlas Ingest](https://github.com/hndfaw/atlas-ingest) is the fictional backend companion, focused on retention policies, audit-safe purging, and a generated TypeScript API client. See the [combined Polaris portfolio write-up](docs/POLARIS_PORTFOLIO.md).

## Run locally

Use Node 20 and npm.

```sh
npm ci
npm run dev
npm run typecheck
npm run lint
npm test
```
