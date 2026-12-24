# Home

**V1 • Interactive demo.** Use shared sample content and [local simulations](../../../AGENTS.md). External services and server tests are deferred. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/` · **Access** PublicShell · Published records only  
**Requirements** N02 Q03 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Help a buyer choose a known product or get advice within the first screen.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | Hero | Use the approved headline, introduction and fingerprint with a glowing pulse that starts on all 18 ridges together, follows their curves to the ends and repeats automatically. “Explore products” opens /products. “Request a quote” opens /contact?type=quote. |
| 2 | CategoryGrid | Show the six launch groups from the requirements in editorial order. Show locally bundled product logos with accessible names. Each non-empty group opens /products?category={slug}. |
| 3 | ServiceProcess | Explain the steps from selection through deployment and ongoing support in a separate process strip. Link to Services. |
| 4 | ClientGrid | Use #clients with the heading “Our clients”. Pair the 15 profile names with their logos. No quotes or inferred endorsements. End with “Discuss a requirement” linking to /contact?type=general. |

## Exceptional states

Use the company name as text when the logo is absent. Omit empty optional groups. Keep both primary paths usable without imagery.

## Responsive behaviour

Split hero 7/5 on desktop. On phones keep copy and buttons above art. Collapse categories from three columns to one.

## Acceptance checklist

- [ ] From the hero, open a blank quote without a preselected item.
- [ ] Select a category and confirm the catalogue displays exactly that group.
- [ ] Verify Clients links from this page and other routes, all 15 marks and continuous fingerprint motion with either motion preference.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
