# Staff access

**V1 • Interactive demo.** Use sample data and the [browser simulation rules](../../../AGENTS.md). Real authentication and server operations remain optional V2 work. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/admin/staff` · **Access** AdminShell · Administrator only  
**Requirements** A01 A02 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Manage access for the administrator and optional second staff member.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | StaffList | Display name, account identifier, role and active or pending state. Only Administrator and Editor are valid roles. |
| 2 | InviteDialog | Invite by email with Editor selected by default. Require review before sending. Reject duplicates and allow cancelling pending access. |
| 3 | RoleDialog | Show the effect of promotion, demotion or deactivation. Validate server-side and revoke affected sessions. Log the actor and outcome. |

## Exceptional states

Reject any action leaving no active administrator. Show an access-denied screen to editors without returning the staff list. Plan for two people without imposing an unrequested licence limit.

## Responsive behaviour

Use compact rows with explicit action labels. On narrow screens stack identity and role above actions.

## V1 visual review

- [ ] Show the specified components and exceptional states as design frames at 360, 768 and 1440px. Check local interactions and reset. Confirm no real credentials, uploads or server writes.

## Optional V2 functional checklist

- [ ] Attempt to disable the only administrator and verify access remains intact.
- [ ] Disable the second account and verify its next private request fails.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
