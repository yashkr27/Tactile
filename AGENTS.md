# Tactile • Instructions for coding agents

This monorepo is a client demonstration. V1 is an interactive frontend for ten public templates and nine admin templates. Keep both experiences in the same Vercel project and on the same origin. No production infrastructure is needed.

## Before changing a page

1. Read [the plan](docs/IMPLEMENTATION_PLAN.md) and [architecture](ARCHITECTURE.md). Check the current branch, working tree and any more specific instructions. Preserve unrelated work.
2. Find the route in [the component index](docs/spec.md). Read its exact `docs/public/{page}/spec.md` or `docs/admin/{page}/spec.md`. The page spec governs its layout, component order, interactions and states within the active phase.
3. Follow [design.md](docs/design.md) for visual tokens and [the Figma file](https://www.figma.com/design/sBEQ5Dyh2yAk0A7Cwn59QR) for the responsive layouts. Use the [content library](docs/Tactile_Content_Library.md) for copy and the original logo in docs/assets. Keep Tactile independent. Never publish internal notes, unapproved client claims or former-partner material.
4. Apply the V1 simulations below wherever a spec describes a future server action. Keep V2 tests separate. Update the governing Markdown before changing a route or its contract. A new page requires a spec, index entry and architecture mapping. Dynamic records reuse their template.

## Demo journeys

- Public visitors enter at `/`. Keep staff access out of public navigation. Search and filter local catalogue records. Preserve selection and Back navigation through product detail and quote screens.
- `/admin` opens the mock login. Offer **Administrator** and **Editor** demo personas. Never ask for real credentials. Entering a persona opens `/admin/dashboard`. Signing out clears the simulated session and returns to `/admin`. Direct staff links without a demo session return to the demo login.
- Editors create, edit, preview and submit drafts. Administrators also approve, publish, withdraw, restore and manage sample settings. Model role restrictions for presentation only. Anyone with the demo can select either persona. Store no confidential information.
- Demonstrate the full path from a product edit to the public catalogue. A draft stays private to the mock editor until simulated publication. Publication updates list and detail views without a rebuild. Show **View website** in the admin shell and **Demo • Sample data** on every staff screen.
- Keep simulation controls in staff screens. Public visitors can use verified phone and email links, compose a draft in their own email app or copy its text. Never show a simulated receipt or send data to a server. Do not persist contact data, upload files, invite staff or trigger tracking. Use fixture assets or temporary local previews.

## Shared demo state

- Start from deterministic, bundled fictional fixtures. Keep one shared browser store for both surfaces. Separate the active persona in sessionStorage from non-sensitive content in a versioned localStorage key such as `tactile.demo.v1`.
- Notify same-tab subscribers immediately and handle storage events in other tabs. State survives refresh in the same browser and origin. Do not promise synchronisation across devices, preview hosts or branches.
- If storage is unavailable or invalid, fall back to in-memory fixtures and show a clear notice. Keep form input and selected local files out of persistent storage.
- Provide **Reset demo** with confirmation. Reset only Tactile demo keys and transient previews, restore defaults, refresh open views and return to the demo login. Never clear all browser storage.

## Repository and delivery

Use the existing monorepo boundaries. Keep route-specific UI in its mapped feature and reusable elements under the permitted packages. Never import one app directly into another. Before scaffolding, document the selected workspace tooling and how both surfaces build into one origin. Follow the actual lockfile and scripts. No application commands exist at this documentation baseline.

| Branch | Purpose |
| --- | --- |
| feature/* | Isolated work, reviewed against develop |
| develop | Shared Vercel preview for integration and feedback |
| main | Reviewed client demonstration |

Use one Vercel project for both branches. Each build includes public and admin routes. Check direct loads and refreshes on nested paths. No permanent admin branch or separate admin deployment. Check available branches before assuming develop exists. Do not provision services, merge, deploy or change Vercel settings solely because this file describes the workflow.

Keep PostgreSQL, Payload, working authentication, server APIs, production CMS storage and delivery integrations out of V1. A future static handoff may remove the demo portal. Start V2 only after an explicit decision.

## Before reporting completion

- Verify affected layouts at 360, 768 and 1440px, including keyboard focus, long labels, empty states and broken links.
- Exercise both demo roles, draft isolation, publish, refresh, a second tab, reset and direct route access when those flows are affected. Confirm no real submission or upload occurs.
- Run available checks relevant to the change. For documentation, verify relative links, case-sensitive paths and route parity. For code, include the configured build and affected tests. Report what ran, failures and anything unverified.
- Keep docs in Markdown. Summarise changes concisely and link the commit or preview only when verified.
