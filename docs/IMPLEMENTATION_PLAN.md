# Delivery plan

**Active phase • V1 interactive frontend demo** | [Requirements](Tactile_Website_Requirements.md) | [Component index](spec.md) | [Design system](design.md)

V1 is a browser-only demonstration. See [AGENTS.md](../AGENTS.md) for mock roles, local state and the Vercel branch workflow. A functional CMS is an optional V2 path. The specifications describe the final experience so a designer can account for future states. Their presence does not initiate implementation.

## V1 • Public design

Use the revised public typography and component rules in design.md. Keep reviewed decisions with the corresponding public spec. Any later design deliverables should be linked from that spec. No software stack is required to review these designs.

| Order | Screens | Deliverable and review question |
| --- | --- | --- |
| 1 | Home | Masthead, navigation, hero, categories, service process, client marks and footer. Can a buyer identify Tactile and find a product or quote path immediately? |
| 2 | Products and product detail | Catalogue, filters, empty results, long names, detail and related items. Is the selected product obvious on the next screen? |
| 3 | Services and service detail | Service groupings, task-led cards, scope and contextual enquiry action. Can a visitor proceed without knowing a brand? |
| 4 | Industries and About | Sector anchors, company story, delivery process and optional reference sections. Review with and without cleared logos. |
| 5 | Contact, Privacy and 404 | Quote, service and general variants, notice layout and recovery links. Check local validation, draft handoff and copying without implying delivery. |

## V1 • Admin design demo

Include nine interactive admin screens. Show “Demo • Sample data”. Use local personas and browser-only fixtures. Verify that a simulated publish changes the public view, then reset the demo. No real service calls.

| Screens | Demonstrate visually |
| --- | --- |
| Sign-in and dashboard | Demo persona selector, sample counts, review queue and recent changes |
| Content list, editor and preview | Find a fictional product, show an edited draft and compare mobile and desktop previews |
| Media and history | Sample asset details, revision differences and a restore confirmation |
| Staff and settings | Administrator and Editor permissions, sample contact settings and inactive controls |

### Design acceptance

- [ ] Review ten public templates and nine admin templates at 360, 768 and 1440px. Confirm the logo remains readable and responsive navigation fits.
- [ ] Trace Home → Products → Product detail → Quote and Services → Service detail → Contact in the local click-through. Check the proposed Back behaviour and context labels.
- [ ] Inspect keyboard focus styling, reading order, contrast, large-text reflow, empty lists, unavailable media and long copy. Record runtime accessibility tests for V2.
- [ ] Use fictional data. Test direct phone and mail links without completing calls or sending mail. Disable server submissions and tracking. No live action may be presented as completed.
- [ ] Record the reviewed design version, owner feedback and unresolved decisions. Review does not authorise a public launch.

## Decision after the demo

Ask who will update products and how often. Choose one path before implementation.

- **Static public site.** If periodic developer updates are acceptable, maintain approved content in version control and rebuild for each change. Deliver static pages with phone and email links. Remove simulated submission controls and all admin screens from the public build. Verify that no API, database, CMS account or secret is needed. This can be the final product.
- **Optional V2 CMS.** If staff need to edit and publish independently, evaluate a custom or self-hosted CMS and the cost of storage, upgrades, backup and restoration. PostgreSQL is a candidate only. Name an operations owner before choosing a provider.

## V2 • Only if the CMS is selected

1. Confirm delivery scope and hosting budget. Compare CMS options using [CMS.md](CMS.md). Record the choice and monorepo mapping before coding.
2. Create the workspace, render approved public templates, connect a published-only content source and implement private staff authentication.
3. Build content editing, media, preview, revision history, approval and rollback. Test both roles and the one-person publishing path.
4. Connect catalogue search and forms. Confirm recipients and retention. Test duplicate, delayed, failed and successful submissions with authorised test data.
5. Complete the release checks in the requirements, including redirects, backup restoration, accessibility and security. Obtain separate deployment approval.

Checkout, customer accounts, CRM, live chat and support tickets remain outside both phases.
