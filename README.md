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
current private reference (`0269986`) scored **80/80 machine points** and
**20/20 human points**, for **100/100**, confirmed by Hindreen after the final
pagination-boundary fix. The earlier reference at `e89b8a1` received 18/20 from
Hindreen; that score is retained in the private review history. Full hidden
tests, grader output, the reference solution, and the baseline report stay in a
separate private repository and are available to reviewers on request.

Three runs were completed with Codex CLI on 2026-11-30, each from a fresh clone
of `task-v1` at `550ba0c0ff1f43d33c0a4c56a0769f934b08fc54` and using the same
`TASK.md` prompt. The CLI did not report the model identifier. The scores below
are individual observations, not claims about the model generally. Human scores
were confirmed by Hindreen on 2026-11-30; the reviews were not blind.

| Tool and run | Score | Observed result |
| --- | ---: | --- |
| Codex CLI 0.171.0-alpha.13, 1 | 20/100 | Gate cap after two component test files moved next to their modules; duplicate analytics on an initial URL search. Human rubric 13/20. |
| Codex CLI 0.171.0-alpha.13, 2 | 20/100 | Gate cap after two visible facet test titles were renamed with identical bodies. Human rubric 17/20. |
| Codex CLI 0.171.0-alpha.13, 3 | 75.34/100 | Gate passed. Structure check did not count hooks in the same-file FacetGroup child; Hindreen considered the implementation aligned with the prompt intent. Human rubric 18/20. |

Each [run folder](eval/runs/) contains a public score summary. Sanitized final
diffs are linked from [the observed failure analysis](docs/FAILURE_MODES.md).
The full transcripts and grader JSON are private. Gemini CLI runs have not
started; Hindreen will signal when authentication is ready. Gemini runs will use
only the `TASK.md` prompt, and their full diffs and grader JSON will remain
private.

The Codex sessions also received Codex sidebar-filing instructions outside
`TASK.md`. Their hosted inference required network access. The run clones were
isolated from the shared workspace, reference checkout, and memory files, but
the outer path-isolation sandbox did not block shell network access.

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
