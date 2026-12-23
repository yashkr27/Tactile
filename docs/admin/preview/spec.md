# Private preview

**V1 • Interactive demo.** Use sample data and the [browser simulation rules](../../../AGENTS.md). Real authentication and server operations remain optional V2 work. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/admin/preview/{revision}` · **Access** PreviewShell · Administrator and Editor  
**Requirements** A01 A04 A07 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Inspect a saved revision using the same components as the public page.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | PreviewBar | Identify revision, author, status and “Private preview”. Link back to the editor. Never show these controls on public pages. |
| 2 | ViewportControl | Offer 360px, 768px and fluid desktop widths. Cap preview width to available space. Preserve chosen width while reviewing. |
| 3 | PreviewCanvas | Render the saved snapshot with approved dependencies. For a shared component show a representative consuming page. Disable submission and analytics. |

## Exceptional states

Require a valid session on every preview and asset request. Use private no-store responses and noindex. Missing snapshots provide a return link without showing a different revision.

## Responsive behaviour

Place the toolbar outside the preview frame. Wrap controls on phones. Give the frame an accessible name.

## V1 visual review

- [ ] Show the specified components and exceptional states as design frames at 360, 768 and 1440px. Check local interactions and reset. Confirm no real credentials, uploads or server writes.

## Optional V2 functional checklist

- [ ] Preview unpublished copy and confirm public search and the sitemap remain unchanged.
- [ ] Open the same URL signed out. No draft text or assets are returned.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
