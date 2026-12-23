# Admin dashboard

**V2 only.** This CMS page is excluded from V1 design and implementation. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/admin` · **Access** AdminShell · Administrator and Editor  
**Requirements** A02 A03 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Show what needs attention and provide the shortest path to the next edit.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | WorkCounts | Show Drafts, In review and Published counts. Each links to the corresponding filtered content list. |
| 2 | ReviewQueue | Order submitted revisions oldest first. Show title, type, author and submitted time. Editors may view status. Only administrators see review actions. |
| 3 | RecentChanges | Show the ten latest permitted changes with author, action, timestamp and record link. Exclude enquiry data. |
| 4 | QuickActions | Offer New product, New service and Upload media. Open the editor with type set or the media picker. |

## Exceptional states

Empty queue reads “No drafts awaiting review”. Show a retry for unavailable sections without replacing unknown totals with zero.

## Responsive behaviour

Use three summary tiles above the queue on desktop. On phones stack counts and show changes as labelled rows.

## Acceptance checklist

- [ ] Submit a draft and verify the count and queue update together.
- [ ] Compare both roles. No staff management or publication controls appear for an editor.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
