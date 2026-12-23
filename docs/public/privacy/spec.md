# Privacy notice

**V1 • Design only.** Illustrate this page and its states with sample content. Simulate actions. Runtime behaviour and functional tests below are V2. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/privacy` · **Access** PublicShell · Published records only  
**Requirements** N09 E05 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Explain the actual handling of website enquiries before visitors send information.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | NoticeHeading | Display the approved title and effective date from the published revision. |
| 2 | NoticeBody | Include purpose, fields collected, recipients, retention, measurement, user choices and contact channel. Use approved wording only. |
| 3 | PrivacyContact | Link to the designated privacy contact and provide a way back to Contact. |

## Exceptional states

Missing approved notice blocks launch and form submission. If temporarily unavailable, offer direct contacts and retry. No speculative retention period.

## Responsive behaviour

Single reading column with anchored headings and wrapping email links. Keep content legible at 200% zoom.

## Acceptance checklist

- [ ] Verify footer and form resolve to the same approved notice.
- [ ] Open the notice from a partially completed form and return without losing fields.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
