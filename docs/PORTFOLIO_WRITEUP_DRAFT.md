# Polaris-style coding task: Atlas Catalog

Atlas Catalog is a fictional data-catalog app built for a personal portfolio
project. Its search page is halfway through a frontend migration. The task
asks an AI coding agent to finish moving the query bar, facet sidebar, and
pagination controls from class components and an event-bus store to hooks,
while preserving URL behavior, analytics, accessibility, and subtle search
semantics.

I designed a private grader with protected-file checks, visible-test
integrity checks, hidden browser and unit behavior checks, migration-weighted
scoring, and a human rubric. The reference scored 80/80 machine and 20/20
human points. The untouched starting point scored 0/80 machine points.
Six saved attempts were then scored: three Codex CLI sessions and three
Google Antigravity sessions using Gemini 4 Hydrogen Low on the free Starter
quota. These scores describe only those runs.

Review of the first grader version found two integrity-gate false positives:
a test file moved with its source module, and two test titles changed while
their bodies stayed identical. The structure checker also missed hooks in a
same-file child rendered by the named component. Grader v2 fixes those cases,
keeps the original v1 records, and adds focused tests that prove the new rules
and their boundaries. It still rejects changed test bodies, deleted tests,
weakened assertions, new skips, and hookless controls. Rescoring raised
Codex runs 1, 2, and 3 to 87, 97, and 98 out of 100. Gemini runs 1, 2, and 3
scored 74.34, 74.34, and 65.34.

The runs showed different misses. One attempt doubled the initial analytics
event; three left Paginator as a function component without hooks. One
missed the 80% search-page coverage target. A broader Enter regression test
that advanced fake timers by 350 ms was valid, but v1's detector required an
exact 300 ms argument; v2 now accepts 300 ms or more while still requiring an
Enter action and exactly one call. The v2 scores reflect that correction.

The public repo contains the exact task prompt, human rubric, score summaries,
and observed failure analysis. Hidden tests, full grader output, calibration
JSON, and the reference solution remain in a separate private repository and
are available to reviewers on request. The project is Hindreen's personal
portfolio work, is not affiliated with Google DeepMind, and does not claim to
represent its internal evaluation tasks.

The Antigravity model inference was hosted online; its task terminal used a
sandbox with web access denied. No Docker or Podman runtime was available, so
grading ran on the Mac host rather than in the requested clean offline
container. Human reviews were not blind. Those limits are recorded alongside
the results.

Read the [task prompt](../TASK.md), [public rubric](../eval/RUBRIC.md),
[run summaries](../README.md#evaluation-results), and
[observed failure modes](FAILURE_MODES.md).\n
