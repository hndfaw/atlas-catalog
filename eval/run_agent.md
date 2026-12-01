# Agent run method

The recorded Codex runs used the exact prompt in `TASK.md`. Each run started in
a new clone of public tag `task-v1` at
`550ba0c0ff1f43d33c0a4c56a0769f934b08fc54`. All three used Codex CLI
`0.171.0-alpha.13` on 2026-11-30. The CLI JSON events did not report a model
identifier.

Each Codex invocation used a new ephemeral session, ignored user configuration
and rules, and ran from a clone under `/tmp`. An outer macOS sandbox denied
file access to the shared workspace, private grader, reference checkout, and
Codex memory files. The CLI's internal sandbox could not be nested in this
setup, so it was bypassed. Hosted inference required network, and the outer
path-isolation profile did not block shell network access; these runs are not
reported as offline. All three Codex sessions also received Codex sidebar-filing
instructions outside `TASK.md`, so they had additional instruction context.

The private grader ran each final tree under Node 20 with the local Chromium
headless executable. The full hidden suite ran once per agent candidate. The
five-repeat flake calibration was performed separately on the task baseline and
reference solution. Full transcripts, candidate diffs, grader JSON, run
metadata, and human review notes are held in the private grader repository.
Public run folders contain only score summaries. The three Codex diffs already
published under `eval/diffs/` are retained as requested. Future Gemini runs
will receive only `TASK.md`, and public materials will contain score summaries
and short diff excerpts; full Gemini diffs and grader JSON will remain private.

Human rubric scores were assigned with tool identity visible, so they were not
blind. Codex scores were confirmed by Hindreen on 2026-11-30. Gemini CLI is
installed, but Hindreen has not yet confirmed that login is complete; no Gemini
runs have started.
