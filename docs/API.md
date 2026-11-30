# API notes

The local app uses a small JSON API. The development build serves these routes
from Mock Service Worker; no service process is required.

## Search

`GET /api/search` returns one page of catalog results and the facet counts used
by the sidebar.

| Parameter | Meaning |
|---|---|
| `q` | Optional free-text query. |
| `f` | Repeated filter token such as `owner:owner-03` or `tag:pii`. |
| `sort` | `relevance`, `updated`, `name`, or `popularity`. |
| `page` | One-based page number. |
| `pageSize` | Maximum number of results to return. |
| `facetGroup` | Optional group to omit when calculating a facet count. |

Example: `/api/search?q=invoice&f=tag%3Apii&sort=updated&page=1&pageSize=20`.
Filter tokens are repeated rather than joined with commas. The search client
passes the selected filters and sort order to the API on every request.

## Dataset details

`GET /api/datasets/{urn}` returns one dataset record, including its description,
owner, column metadata, tags, classification and catalog timestamps. The URN is
URL-encoded as one path segment by the typed client.

## Saved lists

- `GET /api/lists` returns list summaries for the collections page.
- `GET /api/lists/{id}` returns a saved list and its dataset URNs.

## Errors

Error responses use `{ "code": "...", "message": "..." }`. The client raises
an `ApiError` with the HTTP status and server code so pages can show a readable
message without inspecting a raw response.
