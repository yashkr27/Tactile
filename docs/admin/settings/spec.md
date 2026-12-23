# Site settings

**V1 • Interactive demo.** Use sample data and the [browser simulation rules](../../../AGENTS.md). Real authentication and server operations remain optional V2 work. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/admin/settings` · **Access** AdminShell · Administrator only  
**Requirements** A02 A04 A10 Q04 Q05 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Maintain site-wide content and check operational status as administrator.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | GlobalDetails | Edit approved contact details, office visibility, header and footer links. Save as a global draft using the same approval workflow as pages. |
| 2 | SearchDefaults | Configure title suffix and fallback share image. Validate internal links and prevent duplicate navigation targets. |
| 3 | RedirectList | Record old path and internal destination. Reject loops and collisions with live routes. Include legacy About and Contact paths. |
| 4 | RecoveryStatus | Show last successful daily backup, coverage and last staging restore test. Link to the recovery instructions. Never expose secrets or production restore controls. |

## Exceptional states

Block editor access. Warn on stale or failed backups. Keep the previous live settings if saving or publishing fails.

## Responsive behaviour

Use labelled sections with an in-page index. Stack redirect pairs on phones and keep validation near inputs.

## V1 visual review

- [ ] Show the specified components and exceptional states as design frames at 360, 768 and 1440px. Check local interactions and reset. Confirm no real credentials, uploads or server writes.

## Optional V2 functional checklist

- [ ] Change the footer telephone number. Confirm it appears only after publishing and matches the clickable link.
- [ ] Reject a circular redirect. Confirm /about-us/ and /contact-us/ each resolve in one permanent redirect.
- [ ] Simulate a missed daily backup and verify a visible warning.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
