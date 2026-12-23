# Industries

**V1 • Design only.** Illustrate this page and its states with sample content. Simulate actions. Runtime behaviour and functional tests below are V2. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/industries` · **Access** PublicShell · Published records only  
**Requirements** N06 C04 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Connect each sector to appropriate capabilities without implying client project outcomes.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | SectorNav | Expose #education, #government, #psu and #corporate in this order. Support direct entry by fragment. |
| 2 | SectorSection | Use one heading, typical need and links to published offerings per sector. Examples include lab licensing, departmental integration, utility networks and endpoint protection. |
| 3 | ReferenceList | Show approved names and separately cleared logos. Label them as references. Keep examples distinct from named organisations. |
| 4 | SectorEnquiry | “Discuss your requirements” opens /contact?type=general&sector={key}. Use the four allowed keys only. |

## Exceptional states

Keep all four headings even without references. Fall back to Contact when a sector has no related records.

## Responsive behaviour

Use an anchor rail on desktop and wrapping links above stacked sections on phones. No horizontal carousel.

## Acceptance checklist

- [ ] Deep-link to #psu and verify keyboard focus and matching enquiry context.
- [ ] Clear a logo permission and verify approved text remains visible without the image.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
