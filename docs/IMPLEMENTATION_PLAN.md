# Delivery plan

**Active phase • V1 design only** | [Requirements](Tactile_Website_Requirements.md) | [Component index](spec.md) | [Design system](design.md)

V1 is a design review milestone. V2 is the proposed functional build. The specifications describe the final experience so a designer can account for future states. Their presence does not initiate implementation.

## V1 • Public design

Use the existing design system without reopening the palette or typography. Keep reviewed decisions with the corresponding public spec. Any later design deliverables should be linked from that spec. No software stack is required to review these designs.

| Order | Screens | Deliverable and review question |
| --- | --- | --- |
| 1 | Home | Masthead, navigation, hero, categories, services, sector links and footer. Can a buyer identify Tactile and find a product or quote path immediately? |
| 2 | Products and product detail | Catalogue, filters, empty results, long names, detail and related items. Is the selected product obvious on the next screen? |
| 3 | Services and service detail | Service groupings, task-led cards, scope and contextual enquiry action. Can a visitor proceed without knowing a brand? |
| 4 | Industries and About | Sector anchors, company story, delivery process and optional reference sections. Review with and without cleared logos. |
| 5 | Contact, Privacy and 404 | Quote, service and general variants, notice layout and recovery links. Illustrate invalid, sending, accepted and failed states with conspicuous sample labels. |

### Design acceptance

- [ ] Review all ten templates at 360, 768 and 1440px. Confirm the logo remains readable and responsive navigation fits.
- [ ] Trace Home → Products → Product detail → Quote and Services → Service detail → Contact in frames or a local click-through. Check the proposed Back behaviour and context labels.
- [ ] Inspect keyboard focus styling, reading order, contrast, large-text reflow, empty lists, unavailable media and long copy. Record runtime accessibility tests for V2.
- [ ] Use fictional data. Disable actual submissions, calls, email, tracking and external side effects. No live action may be presented as completed.
- [ ] Record the reviewed design version, owner feedback and unresolved decisions. Review does not authorise a public launch.

## V2 • Functional implementation, deferred

1. Confirm delivery scope and hosting budget. Compare CMS options using [CMS.md](CMS.md). Record the choice and monorepo mapping before coding.
2. Create the workspace, render approved public templates, connect a published-only content source and implement private staff authentication.
3. Build content editing, media, preview, revision history, approval and rollback. Test both roles and the one-person publishing path.
4. Connect catalogue search and forms. Confirm recipients and retention. Test duplicate, delayed, failed and successful submissions with authorised test data.
5. Complete the release checks in the requirements, including redirects, backup restoration, accessibility and security. Obtain separate deployment approval.

Checkout, customer accounts, CRM, live chat and support tickets remain outside both phases.
