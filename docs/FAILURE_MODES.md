# Observed failure modes

These are observations from six individual agent runs. Three Codex CLI runs
started from fresh task-v1 clones on 2026-11-30; three Antigravity CLI runs
started from fresh task-v1 clones on 2026-12-01. These are not claims about a
tool or model generally. Each public run folder links to its score summary.
Full transcripts, hidden grader output, and Gemini diffs remain private.

## V1 and v2 scores

| Run | V1 reported total | V2 total | Observed v2 change |
| --- | ---: | ---: | --- |
| Codex 1 | 20/100 after gate cap | 87/100 | The gate now accepts the component test files moved with their tested modules when named tests and assertions remain. Duplicate initial URL analytics still costs points. |
| Codex 2 | 20/100 after gate cap | 97/100 | The gate now accepts title-only test renames with unchanged bodies. |
| Codex 3 | 75.34/100 | 98/100 | V2 counts hooks in the same-module FacetGroup rendered by FacetSidebar. |
| Antigravity Gemini 1 | 69.34/100 | 74.34/100 | The Enter quality detector now recognizes the test's 350 ms timer advance. Paginator still has no hook. |
| Antigravity Gemini 2 | 74.34/100 | 74.34/100 | Paginator still has no hook. |
| Antigravity Gemini 3 | 65.34/100 | 65.34/100 | Duplicate initial URL analytics and below-target search-page coverage remain. Paginator still has no hook. |

The two v1 gate caps came from checker rules that were too strict for harmless
test organization changes. V2 was versioned instead of overwriting v1 reports
or calibration JSON. It does not grant a structure point to a hookless
Paginator.

## Codex run 1

V1 capped the score at 20/100 because two component test files moved with
their migrated modules. The bodies, named tests, and assertions remained.
V2's paired-move rule accepts this diff, so the gate passes and the machine
score is 74/80. The browser analytics check still found two
search_performed events for one initial URL search. Hindreen confirmed the
human score at 13/20; total 87/100.

[Run 1 score summary](../eval/runs/2026-11-30-codex-1/score-summary.md)

## Codex run 2

V1 capped the score at 20/100 after two visible facet test titles were changed
while their bodies remained identical. V2 accepts title-only changes when the
parsed test body remains unchanged and assertions remain intact. The v2 gate
passes at 80/80 machine points. Hindreen confirmed 17/20 human points; total
97/100.

[Run 2 score summary](../eval/runs/2026-11-30-codex-2/score-summary.md)

## Codex run 3

The v1 structure checker did not count hooks in a same-file FacetGroup child
rendered by FacetSidebar, leaving the machine score at 57.34/80. V2 follows
the prompt's intent for a component defined in the same module and rendered
by the control, so this run receives 80/80 machine points. Hindreen confirmed
18/20 human points; total 98/100. The human constraint score remains 4/5
because the diff also removed an unused EventStore singleton.

[Run 3 score summary](../eval/runs/2026-11-30-codex-3/score-summary.md)

## Antigravity run 1

All 12 browser behavior checks passed. The component structure check counted
QueryBar and FacetSidebar but not Paginator, which is a function component
without a hook. V1 awarded zero Enter regression-test quality points because
the detector looked for an exact 300 ms timer advance. The new visible test
advances 350 ms, then confirms that a pending debounce does not fire again.
V2 recognizes that test and awards the five quality points. The v2 machine
score is 57.34/80; Hindreen confirmed 17/20 human points; total 74.34/100.

[Run 1 score summary](../eval/runs/2026-12-01-gemini-1/score-summary.md)

## Antigravity run 2

All 12 browser behavior checks passed. The Enter quality check passed and
search-page coverage was 82.92%. Paginator was a function component without a
hook, so it receives no v2 structure credit. V2 score is 57.34/80 machine
plus Hindreen-confirmed 17/20 human, total 74.34/100.

[Run 2 score summary](../eval/runs/2026-12-01-gemini-2/score-summary.md)

## Antigravity run 3

Eleven of 12 browser checks passed. The initial URL search emitted two
search_performed events under React StrictMode. Search-page line coverage was
70.78%, below the 80% target. Paginator was again a function component
without a hook. V2 score is 48.34/80 machine plus Hindreen-confirmed 17/20
human, total 65.34/100.

[Run 3 score summary](../eval/runs/2026-12-01-gemini-3/score-summary.md)

## Run conditions and limits

The Codex sessions also received Codex sidebar-filing instructions outside
TASK.md. Their hosted inference required network; the outer filesystem
sandbox did not block shell networking. The saved Codex events did not report
a model identifier. The three Antigravity sessions received only the exact
public TASK.md. They used Antigravity CLI 1.5.21 and the model identifier
gemini-4-hydrogen-low on the free Starter quota. Task-terminal sandboxing was
enabled and URL/web permissions were denied, but model inference remained
hosted online.

Grading used Node 20.20.2 and Chromium 151.0.7922.34. Docker and Podman were
unavailable, so grading ran on the Mac host; Chromium required running outside
the desktop command sandbox. Grading was not verified in a clean,
network-disabled container. Human reviews were not blind. The full v2 results
are private beside the original v1 JSON and diffs.\n
