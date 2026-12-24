# Contact and quotes

**Public refresh.** Use mailto and a copy fallback. The visitor reviews and sends the draft. Do not store inputs or simulate a receipt. Include both office addresses and direct links.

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
| 5 | EmailDraft | Validate active fields. Open the visitor’s email app with an encoded subject and body. |
| 6 | CopyEnquiry | Offer a manual copy option if the clipboard is blocked or the message is too long for mailto. |

## Exceptional states

Keep input editable when mail is unavailable. No server delivery, tracking or success receipt.

## Responsive behaviour

Two columns for contact block and form on desktop. On mobile show compact contact links then one field per row. Keep labels visible.

## Acceptance checklist

- [ ] Switch quote to service and back. Preserve quantity locally but omit it from a service submission.
- [ ] Check the draft recipient and context, keyboard navigation, long text and fallback. Never send a test email.
