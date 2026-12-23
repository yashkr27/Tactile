# API contracts

**V2 proposal only.** V1 uses annotated states with fictional data. There are no live requests or routes to implement during design. Paths below describe application operations. A CMS adapter may map them to native methods without exposing private CMS fields.

## Public operations

| Method and path | Input | Result |
| --- | --- | --- |
| GET /api/pages/{key} | Fixed page key | Published sections, metadata and cleared references |
| POST /api/products/search | Optional text and category, positive page number | Matching summaries, total and page. Twelve per page. Keep raw search terms out of URLs, analytics and logs. |
| GET /api/products/{slug} | Canonical slug | Published detail, approved resources and related services |
| GET /api/services | Optional primary group | Ordered published groups and summaries |
| GET /api/services/{slug} | Canonical slug | Scope, preparation and related products |
| POST /api/enquiries | Request key and validated active form fields | Opaque reference after provider acceptance, or a pending or error outcome |

Use the [Contact spec](public/contact/spec.md) for field limits. Reject unexpected fields. Resolve item IDs against published records and strip URL query parameters. An identical retry returns the previous outcome. A changed payload with the same key returns a conflict. A pending request displays no success message. Confirm final delivery via provider events and alert the designated operator on later failure.

## Private operations

All paths below use /api/admin as a prefix. Validate the session and permissions at every boundary. Staff identity and second-factor challenge routes depend on the chosen provider.

| Method and path | Permission | Contract |
| --- | --- | --- |
| GET /records and /records/{id} | Both roles | Filter by type, status and title. Lists contain 25 records per page. Restrict global settings to administrators. |
| POST /records | Both roles | Create an allowed repeatable record as a draft |
| POST /records/{id}/revisions | Both roles | Require expected revision and validated changes. Return the new revision ID. |
| GET /revisions/{id}/preview | Both roles | Return the authorised snapshot privately with caching disabled |
| POST /revisions/{id}/submit | Both roles | Submit the latest draft for review |
| POST /revisions/{id}/decision | Administrator | Return with comment, approve or publish. Require current approval for publication. |
| POST /records/{id}/actions | Administrator | Withdraw, archive or restore a named revision as a draft. Check dependencies. |
| POST /media | Both roles | Validate and quarantine upload. Return asset ID and status. |
| DELETE /media/{id} | Administrator | Reject removal when referenced |
| PATCH /staff/{id} and /settings | Administrator | Update access or create a settings draft. Preserve the last active administrator. |

## Response rules

Use 200 for completed reads or updates, 201 for creation and 202 for pending work. Errors include a stable code, safe message, optional field errors and request ID. Use 401 for missing sessions, 403 for forbidden staff operations, 404 for absent public records including drafts, 409 for stale changes, 422 for invalid input, 429 for throttling and 503 for unavailable dependencies. Preserve user input after recoverable errors.
