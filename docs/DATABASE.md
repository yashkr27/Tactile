# Persistence model

**V1 needs no database.** Use bundled samples and versioned browser storage as defined in [AGENTS.md](../AGENTS.md). Static delivery also needs no application database or DBA. PostgreSQL remains optional. Only a functional CMS needs durable storage for content and its publication history even when there is just one staff account. This is a logical model, not a migration script.

| Entity | Key fields and relationships |
| --- | --- |
| Staff | ID, unique identity-provider subject, role, active state. Keep at least one active administrator. |
| Record | ID, type, stable route key, current draft ID, live revision ID, archive time. One fixed record per page or global settings group. |
| Revision | ID, record ID, sequence, parent, snapshot, author, created time. Unique sequence per record. Immutable after creation. |
| Review event | Revision, actor, action, time, comment. Approval belongs to one exact revision. |
| Catalogue links | Each product revision references a brand and category. Each service has a primary group. Bind related records by ID and persist ordered links per revision. |
| Asset and usage | Storage key, verified type, size, rights, alt text and scan state. Join revisions to assets. Keep binaries in object storage. |
| Redirect | Unique legacy path, internal destination and activation time. Reject loops and collisions. |
| Delivery receipt | Unique request key, opaque reference, status, provider identifier and expiry. A receipt does not require a permanent customer database. |

## Data invariants

- Enforce unique canonical paths per route type. Index published lookups, status and revision history. Filter public results by the live pointer and expose only cleared fields.
- A publish transaction checks role, expected revision, approval and dependencies, then changes the pointer and appends the event atomically. Refresh dependent pages, search and sitemap after commit.
- Never replace a live revision during draft editing. Restore by copying a prior snapshot into a new draft. Protect files referenced by retained versions.
- Keep sensitive enquiry payloads separate from CMS records. Confirm a retention period before collection. Avoid indefinite message storage. Reconcile interrupted delivery attempts before retrying.
- Back up records and assets daily. Restore together into isolated staging and check references, permissions and history. Document the result before launch.

Map these concepts to the chosen CMS before introducing physical tables. Use the [architecture](../ARCHITECTURE.md) for schema and migration ownership.
