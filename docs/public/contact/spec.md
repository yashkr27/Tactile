# Contact and quotes

**V1 • Interactive demo.** Use shared sample content and [local simulations](../../../AGENTS.md). External services and server tests are deferred. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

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
| 5 | EmailDraft | Validate active fields and open a draft addressed to the profile email. The visitor reviews and sends it. Keep type-specific drafts in memory when switching. |
| 6 | CopyFallback | Offer copy and manual selection when email or clipboard access is unavailable. Never claim delivery. |

## Exceptional states

For invalid context explain that the item is unavailable and allow manual entry. Focus the first error. Keep input available. Do not retain it in browser storage or the page URL.

## Responsive behaviour

Two columns for contact block and form on desktop. On mobile show compact contact links then one field per row. Keep labels visible.

## Acceptance checklist

- [ ] Switch quote to service and back. Preserve quantity locally but omit it from a service submission.
- [ ] Verify the recipient and encoded draft without sending mail.
- [ ] Test long text, validation and clipboard fallback.
- [ ] Inspect URLs, logs and analytics for personal data using synthetic values only.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
