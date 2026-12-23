# Contact and quotes

**V1 • Design only.** Illustrate this page and its states with sample content. Simulate actions. Runtime behaviour and functional tests below are V2. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/contact` · **Access** PublicShell · Published records only  
**Requirements** N08 E01–E05 Q03 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Let visitors send a request with enough context for follow-up or choose a direct contact.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | ContactBlock | Use the shared profile email and both telephone numbers. Only show verified offices. Keep direct links available during failures. |
| 2 | EnquiryType | Choose quote, service or general. Default to general. Resolve product, service and sector query values against approved records. Allow clearing and changing context. |
| 3 | EnquiryFields | Require trimmed name (1–100), valid email (up to 254), type and message (1–4000). Optional organisation (150) and phone (30). Quote adds optional product, positive integer quantity or “Not sure”, and target date. Allow free-text product. |
| 4 | PrivacyLink | Explain data use and link /privacy without losing the in-progress form. No uploads, credentials or payment fields. |
| 5 | SubmitRequest | Use “Send enquiry”. Disable during submission. Send only active fields and sanitised source path. Keep type-specific drafts in memory when switching. |
| 6 | Receipt | Replace the form only after confirmed acceptance. Announce reference and offer a fresh enquiry. Never promise a response time. |

## Exceptional states

For invalid context explain that the item is unavailable and allow manual entry. Focus the first error. Preserve input on rejection, timeout or rate limit. Show retry and direct options. Reuse the request key on ambiguous retries.

## Responsive behaviour

Two columns for contact block and form on desktop. On mobile show compact contact links then one field per row. Keep labels visible.

## Acceptance checklist

- [ ] Switch quote to service and back. Preserve quantity locally but omit it from a service submission.
- [ ] Double-submit a valid form and verify one inbox message and one reference.
- [ ] Simulate a timeout and a validation error separately. Neither displays success. Retry without losing fields.
- [ ] Inspect URLs, logs and analytics for personal data using synthetic values only.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
