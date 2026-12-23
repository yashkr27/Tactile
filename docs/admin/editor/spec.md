# Content editor

**V1 • Interactive demo.** Use sample data and the [browser simulation rules](../../../AGENTS.md). Real authentication and server operations remain optional V2 work. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/admin/content/{id}` · **Access** AdminShell · Administrator and Editor  
**Requirements** A04 A05 A07 A08 C02–C05 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Edit fixed page sections and catalogue records through one schema-driven workspace.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | RecordHeader | Show record type, title, live version and working status. The reserved ID new creates a draft on first save and changes to the assigned ID. |
| 2 | FieldGroups | Load fields from the master schema. Show required markers, related record pickers, ordered sections and the media picker. Support keyboard reordering. |
| 3 | MetadataPanel | Edit title, description, slug where allowed, source, evidence and permissions. Validate required fields and unique paths before review. |
| 4 | DraftActions | Save draft, preview, submit for review and view history. Warn before leaving unsaved changes. Save a new immutable revision. An edit cancels prior approval. |
| 5 | DecisionBar | Administrator only. Return with comments, approve an exact revision, publish it or withdraw the live version after confirmation. Display the affected URL. |

## Exceptional states

A stale revision prompts comparison and reload without silent overwrite. Keep unsaved input after server errors. Block publication of missing, broken or uncleared required fields.

## Responsive behaviour

Group fields in a main column with a status sidebar. Move status above fields on phones. Ensure actions never obscure the focused field.

## V1 visual review

- [ ] Show the specified components and exceptional states as design frames at 360, 768 and 1440px. Check local interactions and reset. Confirm no real credentials, uploads or server writes.

## Optional V2 functional checklist

- [ ] Save a product and verify the public site is unchanged. Reject a duplicate slug.
- [ ] Submit, approve, then edit. Verify the previous approval cannot publish the new revision.
- [ ] As the sole administrator create, approve and publish a service. Verify public discovery within five minutes.
- [ ] Reject direct publication by an editor. Check the live revision remains unchanged.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
