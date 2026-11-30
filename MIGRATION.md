# Search-page migration

The results portion of search has moved to function components. The controls and
their state wiring still use the legacy search store.

- [x] Move `ResultCard` to a function component.
- [x] Move `ResultList` to a function component.
- [x] Keep the result-count announcement available to assistive technology.
- [ ] Move `QueryBar` to hooks and make Enter cancel its pending debounce.
- [ ] Move `FacetSidebar` to hooks while keeping selected groups expanded.
- [ ] Move `Paginator` to a function component.
- [ ] Move search state and request coordination out of `EventStore`.
- [ ] Keep URL history, legacy bookmarks, analytics and disjunctive counts working.

The store currently owns the request lifecycle and the search URL subscription.
Avoid removing it until all three controls use the replacement state hook.
