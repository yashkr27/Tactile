# Page not found

**V1 • Design only.** Illustrate this page and its states with sample content. Simulate actions. Runtime behaviour and functional tests below are V2. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `unmatched public URL` · **Access** PublicShell · Published records only  
**Requirements** N09 Q04 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Recover from missing, withdrawn or mistyped links without exposing private records.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | MissingPage | Return HTTP 404 and a short explanation. Do not reflect the requested URL in the message. |
| 2 | RecoveryLinks | Provide “Home”, “Explore products” and “Contact Tactile” as ordinary links. |

## Exceptional states

Render without a CMS dependency. Distinguish backend outages with a temporary error response. Exclude this template from indexing.

## Responsive behaviour

Use a compact single column with vertically stacked recovery links on mobile.

## Acceptance checklist

- [ ] Check a missing slug and a draft slug produce indistinguishable public responses.
- [ ] Disable CMS access and verify static recovery links work on an unknown route.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
