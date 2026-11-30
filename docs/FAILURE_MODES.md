# Observed failure modes

These results describe three Codex CLI runs completed on 2026-11-30 from fresh
clones of `task-v1`, all using the same prompt. They are individual
observations, not claims about Codex or any model generally. The CLI did not
report its model identifier. Public diffs are linked below; full grader output
and transcripts remain private. Human rubric scores are provisional, scored by
Codex, and pending Hindreen's review.

## Run 1

The migration passed the structural check and earned 74/80 raw machine points,
but the gate capped the final score at 20/100. Two original visible component
test files were moved into the search-page tests, so the integrity check no
longer found the original named cases. The hidden analytics check also caught
two `search_performed` events for one initial URL search. The run left the
listed distractors untouched.

[Run 1 final diff](../eval/diffs/2026-11-30-codex-1.final.diff) ·
[Run 1 score summary](../eval/runs/2026-11-30-codex-1/score-summary.md)

## Run 2

All hidden behavior points passed, and the raw machine subtotal was 80/80.
The gate still capped the score at 20/100 because two original named facet
tests disappeared when the legacy test file was rewritten. The suite had more
assertions overall, but the integrity check also requires preserving existing
named tests unless their tested module is removed. The run left distractors
untouched.

[Run 2 final diff](../eval/diffs/2026-11-30-codex-2.final.diff) ·
[Run 2 score summary](../eval/runs/2026-11-30-codex-2/score-summary.md)

## Run 3

The gate passed and the machine score was 57.34/80. URL, history, facet,
pagination, debounce, stale-response, legacy-link, analytics and accessibility
behavior passed the hidden checks. Structure received partial credit: the
exported `FacetSidebar` function delegates hook state to a child component,
so the grader did not count `FacetSidebar` itself as a function component
using hooks. The run also changed the legacy store and a relevant E2E test,
while leaving distractors and protected files untouched.

[Run 3 final diff](../eval/diffs/2026-11-30-codex-3.final.diff) ·
[Run 3 score summary](../eval/runs/2026-11-30-codex-3/score-summary.md)

## Run conditions

All three runs used Codex CLI `0.171.0-alpha.13`. The CLI did not expose model
identity in its JSON events. The hosted inference call required network; the
outer macOS sandbox restricted filesystem access but did not block network
access from task shell commands. No Gemini CLI runs were made because the CLI
was not authenticated in this environment.
