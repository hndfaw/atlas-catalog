# Polaris portfolio: Atlas Catalog and Atlas Ingest

Hindreen Abdullah built two fictional repositories to demonstrate coordinated engineering work across different parts of a product stack. Both codebases and their histories were created in one session in late 2026 with AI assistance. Their product details, incidents, tickets, and sample data are fictional. No employer code or confidential data is used.

## Atlas Catalog

[Atlas Catalog](https://github.com/hndfaw/atlas-catalog) is a TypeScript and React task focused on completing a search-page migration while preserving behavior. The evaluation records three Codex CLI and three Antigravity CLI observations, plus a private reference. The public repository includes the exact task, a public rubric, score summaries, and observed failure modes. The README carries the confirmed scores and the limits of the grading setup.

## Atlas Ingest

[Atlas Ingest](https://github.com/hndfaw/atlas-ingest) is the backend companion. The task adds retention policies for tagged dataset metadata, policy-owner authorization, a scheduled purge, dry-run flows, audit records, an Alembic migration, and a generated TypeScript client. It covers UTC boundaries, current-version protection, overlapping rules, idempotency, transactions, and cursor pagination.

The private grader gives 80 machine points and uses a separate 20-point human rubric. The frozen starter scored 0/80 and the reference scored 80/80 in five repeated calibration runs after evaluator correction. Six saved candidate runs were regraded: Codex CLI scores were 77, 77, and 80; Antigravity CLI scores were capped at 20 each after a protected-file gate failure, with uncapped behavior and quality points of 77, 71, and 77. Human scores are provisional, scored by Codex, and pending Hindreen's confirmation. The first pass used randomized labels, but the review is not independent of the Codex runs.

Across those six runs, five candidates did not roll back purged rows when an audit write failed. One run omitted the eligible IDs from both dry-run interfaces. One Codex run passed all machine checks. These are observations from a small sample, not general tool or model comparisons. See Atlas Ingest's [failure-mode notes](https://github.com/hndfaw/atlas-ingest/blob/main/docs/FAILURE_MODES.md) for more.

## Limits

The evaluator was corrected after the first agent batch because stale fingerprints and reference-specific internal assumptions invalidated the initial scores. The same saved final trees were regraded with the same run seeds. This post-run correction weakens pre-registration. Agent inference was hosted online; although app-level network use was blocked by the grader, arbitrary candidate socket isolation was not fully verified. The source history for both projects honestly shows one-session construction rather than simulated multi-day development.

The private grader, hidden tests, full run diffs and transcripts, baseline hashes, and reference implementation remain private to avoid contaminating either task. Human scores for Atlas Ingest await Hindreen's confirmation.
