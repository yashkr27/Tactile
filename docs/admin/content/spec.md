# Content list

**V1 • Interactive demo.** Use sample data and the [browser simulation rules](../../../AGENTS.md). Real authentication and server operations remain optional V2 work. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/admin/content` · **Access** AdminShell · Administrator and Editor  
**Requirements** A03 A04 A05 A07 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Locate editable pages, products, services, brands, categories and references.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | ContentToolbar | Filter by type, status and case-insensitive title. Combine filters. Clear all resets to newest update first. |
| 2 | RecordTable | Show title, type, latest draft status, live status, author and modified date. Paginate at 25. Open a row in the editor. |
| 3 | CreateRecord | Choose a repeatable type and open /admin/content/new?type={type}. Fixed pages and global content have one record each. |
| 4 | ArchiveDialog | Administrator only. List dependent records and require explicit confirmation. Withdraw live items before archiving. Protect fixed pages. |

## Exceptional states

Show distinct empty list and no matches states. Flag references that prevent archiving. Preserve list position after returning from a record.

## Responsive behaviour

Use a labelled filter panel and table on desktop. On phones render title, status and actions in stacked rows.

## V1 visual review

- [ ] Show the specified components and exceptional states as design frames at 360, 768 and 1440px. Check local interactions and reset. Confirm no real credentials, uploads or server writes.

## Optional V2 functional checklist

- [ ] Find a published product with a newer draft and verify both states are visible.
- [ ] Attempt duplicate Home creation and editor archive via a direct request. Both fail.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
