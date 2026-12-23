# Staff sign-in

**V1 • Interactive demo.** Use sample data and the [browser simulation rules](../../../AGENTS.md). Real authentication and server operations remain optional V2 work. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/admin` · **Access** AuthShell · Signed-out staff\
**Requirements** A01 A02 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Authenticate an individual staff member before loading any private content.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | IdentityStep | Offer the configured identity provider’s sign-in method. No public registration or role choice. |
| 2 | FactorStep | Complete a second factor through the provider. Offer its recovery path and an option to cancel. |
| 3 | SessionRedirect | After both steps verify active membership and redirect to the requested permitted admin path or /admin/dashboard. |

## Exceptional states

Show a generic error for invalid or disabled accounts. Handle cancelled and expired challenges with retry. Reject external return URLs.

## Responsive behaviour

Use a centred form up to 420px with one action per step. Support keyboard navigation and password managers.

## V1 visual review

- [ ] Show the specified components and exceptional states as design frames at 360, 768 and 1440px. Check local interactions and reset. Confirm no real credentials, uploads or server writes.

## Optional V2 functional checklist

- [ ] Attempt direct access to a draft before completing the second factor. Confirm no content is returned.
- [ ] Sign out and verify browser Back cannot recover the dashboard.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
