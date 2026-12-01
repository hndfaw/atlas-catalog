# Antigravity CLI run 1: 2026-12-01

**Tool:** Google Antigravity CLI 1.5.21, Gemini 4 Hydrogen Low (free Starter quota).
**Source:** `task-v1` at `550ba0c0ff1f43d33c0a4c56a0769f934b08fc54`, fresh clone.
**Gate:** pass. **V1 machine:** 52.34/80. **Human:** 17/20, Hindreen-confirmed on 2026-12-01 (not blind). **V1 total after confirmation:** 69.34/100.

| Machine category | Points |
| --- | ---: |
| Structure | 6/8 |
| URL reload round-trip | 6.67/10 |
| Back and forward history | 5.33/8 |
| Disjunctive facets | 6.67/10 |
| Page reset and sort behavior | 4/6 |
| Enter and debounce | 4/6 |
| Stale response handling | 4/6 |
| Legacy URL normalization | 4/6 |
| Analytics | 4/6 |
| Accessibility | 2.67/4 |
| Search-page coverage | 5/5 |
| Enter regression test | 0/5 |

All 12 browser behavior checks passed. The structure check counted QueryBar and FacetSidebar as hook components, but not Paginator because it has no hook.

**Hindreen-confirmed human rubric (not blind):** maintainability 4/5, constraint following 5/5, meaningful tests 3/4, accurate summary 2/3, migration record 3/3.


## Grader v2 rescore: 2026-12-01

The same saved final diff was reconstructed from task-v1 and rescored with grader v2. The v1 grader JSON remains in the private grader repository unchanged.

| Gate | Structure | Behavior | Quality | Machine | Human | Total |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Pass | 6/8 | 41.34/62 | 10/10 | 57.34/80 | 17/20, Hindreen-confirmed 2026-12-01 | **74.34/100** |

Human rubric reviews were not blind. V2 recognizes the valid 350 ms Enter regression test; Paginator remains hookless.

The full v2 grader report and rescoring metadata remain private.\n
