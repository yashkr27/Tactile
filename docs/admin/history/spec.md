# Revision history

**V1 • Interactive demo.** Use sample data and the [browser simulation rules](../../../AGENTS.md). Real authentication and server operations remain optional V2 work. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/admin/content/{id}/history` · **Access** AdminShell · Administrator and Editor  
**Requirements** A07 A09 A10 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Inspect what changed and recover a prior version safely.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | RevisionList | List revision number, author, time, action and status newest first. Mark the live version independently. |
| 2 | RevisionDiff | Compare the chosen revision with the current draft or live version. Show changed text, relationships and media by field. |
| 3 | RestoreDialog | Administrator only. Confirm source and target. Create a fresh draft with a link to its origin and open the editor. |

## Exceptional states

Flag missing or retired dependencies. Require replacement before publishing. A failed restore must leave current draft and live content untouched.

## Responsive behaviour

Use a split comparison at desktop widths and labelled Before and After blocks on phones. Indicate additions and removals in words.

## V1 visual review

- [ ] Show the specified components and exceptional states as design frames at 360, 768 and 1440px. Check local interactions and reset. Confirm no real credentials, uploads or server writes.

## Optional V2 functional checklist

- [ ] Restore version two after publishing version five. Five stays live and two remains in history.
- [ ] Verify an editor can inspect changes but cannot restore through the interface or server.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.
