# Agent run method

## Codex runs

The three recorded Codex runs used fresh clones of public tag `task-v1` at
`550ba0c0ff1f43d33c0a4c56a0769f934b08fc54` and the task in `TASK.md`. They
used Codex CLI `0.171.0-alpha.13` on 2026-11-30. The CLI JSON events did not
report a model identifier.

Each Codex invocation used a new ephemeral session and ran from a clone under
`/tmp`. An outer macOS sandbox denied file access to the shared workspace,
private grader, reference checkout, and Codex memory files. The CLI's internal
sandbox could not be nested in this setup, so it was bypassed. Hosted inference
required network, and the outer path-isolation profile did not block shell
network access; these runs are not reported as offline. All three Codex
sessions also received Codex sidebar-filing instructions outside `TASK.md`,
so they had additional instruction context.

## Antigravity runs

The three Antigravity runs used fresh clones of the same `task-v1` commit and
only the exact text of `TASK.md`. Each used Google Antigravity CLI 1.5.21 and
the CLI-reported model identifier `gemini-4-hydrogen-low`, under the free
Antigravity Starter quota. No paid subscription was used. Each was a new
headless session with no Codex conversation memory or private grader/reference
access. The outer macOS sandbox denied the shared workspace, private grader,
reference checkout, Codex memory, and sibling run clones. Antigravity's task
terminal sandbox was enabled and URL/web permissions were denied. Model
inference was hosted online, so these were not offline model runs.

## Grading and records

The graders used Node `v20.20.2` and Google Chrome for Testing Chromium
`151.0.7922.34`. The hidden browser suite ran once for each agent candidate;
the separate baseline/reference flake calibration ran five repeats. The full
grader output, hidden test names, transcripts, and Gemini diffs are private in
`atlas-catalog-grader/runs/`; public run folders contain score summaries only.

No Docker or Podman runtime was installed on the Mac. The grader therefore ran
on the local host rather than in the intended clean container. Chromium could
not start under the desktop command sandbox because its macOS bootstrap was
denied, so the grader was rerun outside that sandbox. Consequently, the
candidate grading process was not verified under a network-disabled
container. The Antigravity task terminal did use its sandbox, but model
inference itself remained online. This environment limitation is recorded so
the scores are not presented as clean-container, offline results.

Human rubric scores were assigned with tool identity visible, so they were
not blind. Codex scores were confirmed by Hindreen on 2026-11-30. Gemini
scores are provisional, scored by Codex on 2026-12-01, and pending Hindreen's
review. The two earlier Codex test-integrity gate caps and the
same-file-child-component structure check remain under review; the grader
weights have not been changed.
