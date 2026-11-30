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
updated private reference solution scored **80/80 machine points**; its human
score is pending Hindreen's re-review after the fixes. Full hidden tests,
grader output, the reference solution, and the baseline report stay in a
separate private repository and are available to reviewers on request.

Three runs were completed with Codex CLI on 2026-11-30, each from a fresh clone
of `task-v1` at `550ba0c0ff1f43d33c0a4c56a0769f934b08fc54` and using the same
`TASK.md` prompt. The CLI did not report the model identifier. The scores below
are individual observations, not claims about a model generally.

| Tool and run | Score | Observed result |
| --- | ---: | --- |
| Codex CLI 0.171.0-alpha.13, 1 | 20/100 | Provisional human score; gate cap after visible-test integrity failure; duplicate analytics on an initial URL search. |
| Codex CLI 0.171.0-alpha.13, 2 | 20/100 | Provisional human score; gate cap after two original facet test cases were removed while editing the test file. |
| Codex CLI 0.171.0-alpha.13, 3 | 72.34/100 | Provisional human score; gate passed; the FacetSidebar wrapper did not itself use a hook, so only two controls counted as hook migrations. |

The human scores for these three Codex runs were scored provisionally by Codex
and are pending Hindreen's review. They are separate from Hindreen's confirmed
15/20 score for the private reference solution.

Each [run folder](eval/runs/) contains a public score summary. Sanitized final
diffs are linked from [the observed failure analysis](docs/FAILURE_MODES.md).
The full transcripts and grader JSON are private. No Gemini CLI runs were
completed: Gemini CLI was installed but required authentication that was not
configured in this environment.

Codex's hosted inference required network access. The run containers were
fresh clones, and an outer macOS sandbox denied access to the shared workspace,
reference checkout, and memory files; shell network access was not blocked.
The task prompt itself tells agents that the task environment has no network.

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
