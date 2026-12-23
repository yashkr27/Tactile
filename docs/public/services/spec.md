# Services

**V1 • Interactive demo.** Use shared sample content and [local simulations](../../../AGENTS.md). External services and server tests are deferred. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/services` · **Access** PublicShell · Published records only  
**Requirements** N05 C03 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Let a visitor start with a problem even if they have no preferred vendor.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | ServiceJumpLinks | Offer prominent icon links for Software and research, Infrastructure and security, Support and continuity, and Digital development. Omit empty groups. |
| 2 | ServiceGroup | Give each group a numbered heading on a tinted surface with white service cards. Use stable fragment IDs and CMS ordering. |
| 3 | ServiceCard | Render the service name, customer need and scope summary. Link to /services/{slug}. Assign each service one primary group. |
| 4 | AdviceLink | Offer “Help me choose” at the end, linking to /contact?type=general. |

## Exceptional states

If no groups are available, keep the advice link and direct contacts. Distinguish a load failure from an empty catalogue.

## Responsive behaviour

Wrap jump links on narrow screens. Use two cards per row from tablet width and one below. Preserve group headings.

## Acceptance checklist

- [ ] Reconcile all 16 source services against published, grouped or held records.
- [ ] Follow each jump link and verify its heading remains visible below navigation.
- [ ] Verify unpublished services do not appear in a group.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
