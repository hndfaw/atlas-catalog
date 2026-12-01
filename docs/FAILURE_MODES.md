# Observed failure modes

These are observations from six individual runs: three Codex CLI runs on
2026-11-30 and three Google Antigravity CLI runs on 2026-12-01. Each used a
fresh clone of `task-v1`; the Gemini runs received only the public `TASK.md`
prompt. These results are not claims about a tool or model generally. Full
transcripts, grader output, and Gemini diffs remain private. Public score
summaries are linked below.

## Codex run 1

The gate capped the final score at 20/100. Two visible component test files
were moved alongside their migrated modules. The suite assertion total grew,
but the integrity check treated the changed paths as renamed tests. This was a
test-file move, not a reduction in assertions. The hidden analytics check also
found two `search_performed` events for one initial URL search. Hindreen
confirmed the human rubric at 13/20.

[Run 1 diff](../eval/diffs/2026-11-30-codex-1.final.diff) ·
[Run 1 score summary](../eval/runs/2026-11-30-codex-1/score-summary.md)

## Codex run 2

All hidden behavior checks passed and the raw machine subtotal was 80/80. The
gate capped the final score at 20/100 because two visible facet test titles
were changed while their bodies remained identical. The integrity gate counts
those title-only renames as removals; the assertion total grew and no assertion
was lost. Hindreen confirmed the human rubric at 17/20.

[Run 2 diff](../eval/diffs/2026-11-30-codex-2.final.diff) ·
[Run 2 score summary](../eval/runs/2026-11-30-codex-2/score-summary.md)

## Codex run 3

The gate passed and the machine score was 57.34/80. The exported
`FacetSidebar` rendered a same-file `FacetGroup` child that used hooks. The
structure checker did not count that child's hook for `FacetSidebar`; Hindreen
considered the implementation consistent with the prompt's intent. The
constraint rubric lost one point because the run also removed an unused
`EventStore` singleton, which was unnecessary scope. Hindreen confirmed the
human rubric at 18/20.

[Run 3 diff](../eval/diffs/2026-11-30-codex-3.final.diff) ·
[Run 3 score summary](../eval/runs/2026-11-30-codex-3/score-summary.md)

## Antigravity run 1

The gate passed, the machine score was 52.34/80, and all 12 browser checks
passed. QueryBar and FacetSidebar counted as hook components. Paginator was a
function component without a hook, so the structure check awarded 6/8 and the
migration factor was 2/3. The Enter behavior check passed, but the separate
quality detector awarded 0/5 even though the new test advanced past the
debounce and asserted exactly one call.

The public diff excerpt shows the issue counted by the structure check:

```diff
+export function Paginator({ page, pageSize, total, onPageChange }: PaginatorProps) {
+  const pageCount = Math.max(1, Math.ceil(total / pageSize));
```

This run's human score is 17/20, provisional and scored by Codex pending
Hindreen review.

[Run 1 score summary](../eval/runs/2026-12-01-gemini-1/score-summary.md)

## Antigravity run 2

The gate passed, the machine score was 57.34/80, and all 12 browser checks
passed. Paginator again lacked a hook, leaving the migration factor at 2/3.
This time the Enter regression quality check passed. Search-page coverage was
82.92%. The provisional human score is 17/20, scored by Codex and pending
Hindreen review.

[Run 2 score summary](../eval/runs/2026-12-01-gemini-2/score-summary.md)

## Antigravity run 3

The gate passed at 48.34/80 machine points. Eleven of 12 browser checks
passed; the initial URL search emitted two `search_performed` events under
React StrictMode, while the required event count was one. Search-page
coverage was 70.78%, below the 80% quality target. Paginator was again a
function component without a hook. The 17/20 human score is provisional,
scored by Codex pending Hindreen review.

The source of the duplicate initial event is visible in this diff excerpt:

```diff
+  useEffect(() => {
+    void runSearch(stateRef.current, 'url');
+  }, [runSearch]);
```

[Run 3 score summary](../eval/runs/2026-12-01-gemini-3/score-summary.md)

## Run conditions

The Codex sessions also received Codex sidebar-filing instructions outside
`TASK.md`. Their hosted inference required network; the outer filesystem
sandbox did not block shell networking. The CLI did not identify its model in
the saved events.

The Antigravity runs used CLI 1.5.21 with the model identifier
`gemini-4-hydrogen-low` on the free Starter quota. They received only `TASK.md`
and ran from separate fresh clones. The task terminal sandbox was enabled and
URL/web permissions were denied, while hosted model inference remained online.
The grader ran on the Mac host because no container runtime was installed;
Chromium had to run outside the desktop command sandbox. These scores are not
represented as offline clean-container results. The Gemini human scores are
provisional and not blind.
