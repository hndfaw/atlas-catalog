# Catalog client architecture

The client is split into API adapters, page components, and shared result
components. Search selection is held in the Redux catalog slice; controls read
their state through selectors and dispatch actions when filters change. Dataset
and saved-list pages load their records through the typed API adapters.

The API contract is defined in `src/api/contract.ts`. The fixture generator
provides stable dataset records so search and detail views can be exercised
without a remote service.
