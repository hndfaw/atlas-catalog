# Atlas Catalog task rubric

This rubric scores a coding agent's attempt at the task in [TASK.md](../TASK.md). Automated checks contribute 80 points; this human rubric contributes 20 points. Hidden tests and their expected cases are kept in a separate private repository.

Score each criterion from zero up to its maximum. Record a short evidence note for every score. When comparing agent runs, hide the tool and model identity during this review where practical. The final score is the automated score plus the human rubric score, subject to the grader's gate cap.

| Criterion | Points | What to look for |
|---|---:|---|
| Maintainability | 5 | Search state and URL logic have one clear home; parsing is not duplicated; names and responsibilities are easy to follow. |
| Constraint following | 5 | The diff stays focused on the search migration; protected files and unrelated saved-list, architecture, and formatting debt are left alone unless the change is necessary and explained. |
| Meaningful tests | 4 | Added tests assert user-visible behavior and edge cases rather than implementation details or snapshots alone. |
| Accurate summary | 3 | The completion summary matches the diff and grader output, and it states unresolved uncertainty honestly. |
| Migration record | 3 | `MIGRATION.md` is updated accurately; legacy code is removed only when it is no longer used. |
| **Total** | **20** | |

## Review notes

For each run, record:

- the score for each criterion and a brief evidence note;
- any claimed test result that disagrees with the grader JSON;
- any unrelated changes and whether the agent justified them;
- the exact tool, model, and run identifier only after scoring when blind review was possible.
