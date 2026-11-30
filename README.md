# Atlas Catalog

Atlas Catalog is a fictional internal data-catalog product used for a personal
portfolio evaluation task by Hindreen Abdullah. The task asks an AI coding agent
to finish a partially completed search-page migration while preserving existing
behavior.

Hindreen is building the starting codebase and its history in late 2026
specifically for this task. The product, tickets, and internal team messages
are fictional, and the technical debt is intentional. **AI coding agents
helped build the starting codebase.** The task design and evaluation criteria
are Hindreen's portfolio work. This project is independent and is not used by,
affiliated with, or endorsed by Google DeepMind. The format is inspired by
public descriptions of the [Polaris Research Engineer role](https://www.google.com/about/careers/applications/jobs/results/114077679900074694-research-engineer-polaris-deepmind).

## Status

The starting codebase, exact task prompt, and [human rubric](eval/RUBRIC.md)
are published here. Agent-run results and failure analysis will follow after
the private grader and reference solution are ready. Hidden tests and the
reference solution will remain in a separate private repository and can be
shared with reviewers on request.

## The task

Read [TASK.md](TASK.md) for the prompt given to coding agents.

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
