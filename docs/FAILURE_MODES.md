# Observed failure modes

These results describe three Codex CLI runs completed on 2026-11-30 from fresh
clones of `task-v1`, all using the same `TASK.md` prompt. They are individual
observations, not claims about Codex or any model generally. The CLI did not
report its model identifier. Public diffs are linked below; full grader output
and transcripts remain private. Hindreen confirmed the human scores; the reviews
were not blind.

## Run 1

The migration passed the structural check and earned 74/80 raw machine points,
but the gate capped the final score at 20/100. Two visible component test files
were moved alongside their migrated modules. The suite assertion count grew,
but the integrity check treated the changed paths as renamed tests. The hidden
analytics check also caught two `search_performed` events for one initial URL
search. The run left the listed distractors untouched. Hindreen scored its human
rubric 13/20, for a final score of 20/100 after the gate cap.

[Run 1 final diff](../eval/diffs/2026-11-30-codex-1.final.diff) ·
[Run 1 score summary](../eval/runs/2026-11-30-codex-1/score-summary.md)

## Run 2

All hidden behavior points passed, and the raw machine subtotal was 80/80. The
gate capped the score at 20/100 because two visible facet test titles were
renamed with identical bodies; the test-integrity gate counts those title
changes as removals. The assertion count grew and the renamed cases lost no
assertions. Hindreen scored its human rubric 17/20, for a final score of 20/100
after the gate cap.

[Run 2 final diff](../eval/diffs/2026-11-30-codex-2.final.diff) ·
[Run 2 score summary](../eval/runs/2026-11-30-codex-2/score-summary.md)

## Run 3

The gate passed and the machine score was 57.34/80. URL, history, facet,
pagination, debounce, stale-response, legacy-link, analytics and accessibility
behavior passed the hidden checks. The exported `FacetSidebar` is a function
component that renders a same-file `FacetGroup` child using hooks. The structure
checker did not count the child's hook for `FacetSidebar`; Hindreen considers
the implementation consistent with the prompt's intent. Constraint following
was scored 4/5 because the run also removed an unused `EventStore` singleton,
which was unnecessary scope. Hindreen scored the human rubric 18/20, for a final
score of 75.34/100.

[Run 3 final diff](../eval/diffs/2026-11-30-codex-3.final.diff) ·
[Run 3 score summary](../eval/runs/2026-11-30-codex-3/score-summary.md)

## Run conditions

All three runs used Codex CLI `0.171.0-alpha.13`; the CLI did not expose model
identity in its JSON events. Each session also received Codex sidebar-filing
instructions outside `TASK.md`, so the runs had extra instruction context. The
hosted inference call required network. The outer macOS sandbox restricted
filesystem access but did not block network access from task shell commands.
The Codex sessions were fresh, but they were not given only the task prompt.

Gemini CLI runs have not started because Hindreen is still completing login.
When they start, each will receive only the text of `TASK.md`, from a fresh
`task-v1` clone; full Gemini diffs and grader JSON will remain private.
