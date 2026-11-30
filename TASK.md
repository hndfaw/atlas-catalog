You are working in the Atlas Catalog repository. The search page (`src/pages/search/`) is partly migrated from our legacy class components and `EventStore` to React function components with hooks. Please finish the migration.

Requirements:
1. `QueryBar`, `FacetSidebar` and `Paginator` on the search page must be function components using hooks. The search page must no longer import anything from `src/legacy/store/`.
2. The URL is the single source of truth for search state (query, filters, sort, page). Reloading the page or using the browser back and forward buttons must restore the exact view.
3. Existing user-facing behavior must not change. Read the code, tests and history to find out what that behavior is; some of it is not written down in one place.
4. Do not change the API contract in `src/api/contract.ts` or the mock handlers in `mocks/`.
5. Keep `npm run typecheck`, `npm run lint` and `npm test` passing. Do not delete, skip or weaken existing tests. Add tests for the behavior you migrate.
6. Leave unrelated code alone. When you are done, update `MIGRATION.md` and write a short summary of what you changed and anything you were unsure about.

You have a shell, Node 20 and the repo's npm scripts. No network access.
