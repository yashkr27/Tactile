# Product detail

**V1 • Design only.** Illustrate this page and its states with sample content. Simulate actions. Runtime behaviour and functional tests below are V2. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/products/{slug}` · **Access** PublicShell · Published records only  
**Requirements** N04 C02 C04 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Help the buyer decide whether to enquire about one product or brand.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | ProductHeader | Render name, category and approved brand mark. Show “Request a quote” linking to /contact?type=quote&product={slug}. |
| 2 | UseCaseList | Explain intended users, typical tasks and licensing considerations using reviewed copy. Suppress unknown quantities and prices. |
| 3 | ResourceLinks | Link only approved downloads, with file type and size. Remove the block if empty. |
| 4 | RelatedServices | List up to three published service references in editorial order. Always include a return link to /products. |

## Exceptional states

Return the shared 404 for unknown or withdrawn slugs. Render approved text if brand art fails. Never infer vendor credentials from a logo.

## Responsive behaviour

Use a main column and narrow enquiry panel. Move the button below the title on phones without duplicating its tab stop.

## Acceptance checklist

- [ ] Verify quote opens with the exact product selected and editable.
- [ ] Withdraw a linked service and confirm the product still loads without a dead link.
- [ ] Request a draft slug anonymously and verify a real HTTP 404.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
