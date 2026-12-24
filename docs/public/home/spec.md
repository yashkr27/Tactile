# Home

**Public refresh.** Show real catalogue marks for each group. Replace the service grid with three linked stages of work. Move sector links to Industries and the footer. Provide a Testimonials anchor on Home with a request for references until attributed quotes are approved.

**Route** `/` · **Access** PublicShell · Published records only  
**Requirements** N02 Q03 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Help a buyer choose a known product or get advice within the first screen.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | Hero | Use the approved headline, introduction and optional illustration. “Explore products” opens /products. “Request a quote” opens /contact?type=quote. |
| 2 | CategoryGrid | Show the six launch groups from the requirements in editorial order. Each non-empty group opens /products?category={slug}. |
| 3 | ServiceHighlights | Link the selection, rollout and support stages to published services. Include “All services”. |
| 4 | Testimonials | Link to a reference request when no approved quotes are available. End with “Discuss a requirement” linking to /contact?type=general. |

## Exceptional states

Use the company name as text when the logo is absent. Omit empty optional groups. Keep both primary paths usable without imagery.

## Responsive behaviour

Split hero 7/5 on desktop. On phones keep copy and buttons above art. Collapse categories from three columns to one.

## Acceptance checklist

- [ ] From the hero, open a blank quote without a preselected item.
- [ ] Select a category and confirm the catalogue displays exactly that group.
- [ ] Unpublish a featured service and verify no empty card remains.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
