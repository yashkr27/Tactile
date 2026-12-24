# Product catalogue

**V1 • Interactive demo.** Use shared sample content and [local simulations](../../../AGENTS.md). External services and server tests are deferred. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/products` · **Access** PublicShell · Published records only  
**Requirements** N03 C01 C02 Q03 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Find a tool by brand, use case or category without needing the exact product spelling.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | ProductSearch | Label “Search products”. Match trimmed case-insensitive substrings across name, aliases, brand and use case. Submit on Enter or Search. |
| 2 | CategoryFilter | Icon buttons with totals and solid selection plus All categories. Store only the valid category slug in the URL. Combine with search using AND. |
| 3 | ResultSummary | Announce count after each change. Clear all resets the search, category and page. |
| 4 | ProductCard | Show a real brand logo, name, category and one use case on white against a tinted catalogue. Use one title link per card to /products/{slug}. Sort alphabetically, then by stable ID. |
| 5 | Pagination | Show 12 items per page. Reset to page one on query or filter changes. Restore search, page, scroll and focus on Back via tab history state. |

## Exceptional states

Unknown categories reset to All. Zero results offer Clear all and “Ask about a product”. A failed fetch offers Retry and preserves input. Keep raw search text out of URLs and analytics.

## Responsive behaviour

Search above results. Use a left filter column on wide screens and a labelled category select above cards on phones. Use one, two or three result columns.

## Acceptance checklist

- [ ] Search “ ADOBE ” against an Adobe fixture and verify a match. Choose a conflicting group and verify zero results.
- [ ] Open the thirteenth result, go Back and verify page two and focus.
- [ ] Verify unpublished products never appear in counts or direct links.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
