# Atlas Catalog

Atlas Catalog is a fictional internal data-catalog product used for a personal
portfolio evaluation task by Hindreen Abdullah. The task asks an AI coding agent
to finish a partially completed search-page migration while preserving existing
behavior.

The starting codebase and its history are being built specifically for this
task. The product, tickets, and internal team messages are fictional, and the
technical debt is intentional. **AI coding agents helped build the starting
codebase.** The task design and evaluation criteria are Hindreen's portfolio
work; this project is not affiliated with, used by, or endorsed by Google
DeepMind.

## Status

This repository is under construction. The exact task prompt, public rubric,
agent-run results, and failure analysis will be added after the starting
codebase and private grader are ready. Hidden tests and the reference solution
will remain in a separate private repository and can be shared with reviewers
on request.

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
