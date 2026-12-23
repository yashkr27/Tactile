# Technology choices

V1 uses only design references and fictional interactions for public and admin screens. A static public site can remain independent of PostgreSQL, authentication and any CMS. The following V2 recommendations are unapproved. No vendor account, payment or package installation is required now.

| Area | V2 candidate | Reason and decision condition |
| --- | --- | --- |
| Workspace | TypeScript, pnpm workspaces | Share types and use one lockfile. Add Turborepo only if task orchestration or caching is useful. |
| Web | Next.js App Router, React | Public pages and dynamic catalogue routes. Map framework entry points in the architecture before scaffolding. |
| Visual system | Tailwind CSS with CSS variables, selected accessible controls | Match design.md. Avoid a second theme. Prefer CSS transitions for the documented motion. |
| CMS | Custom administration or self-hosted Payload | Evaluate the same editorial tasks and maintenance cost in CMS.md. |
| Server | Next.js handlers with domain services | Prefer one deployment initially if compatible with access boundaries. A combined runtime requires an architecture decision before app imports or directory changes. |
| Persistence | PostgreSQL and private object storage | Relational catalogue, revisions and media references. Select providers after evaluating cost, region, recovery and portability. |
| Identity and delivery | Managed staff identity with MFA and transactional email | Evaluate recovery, delivery events and duplicate handling. No account commitments yet. |
| Testing | Vitest, Playwright, GitHub Actions | Cover authorisation, revision changes, accessibility and the buyer journeys. |

## Decisions required before coding

Record selected versions, runtime boundaries, hosting limits, backup ownership, recurring spend and exit plan in docs/decisions/. Use one schema and migration owner. If Payload is selected, use its supported persistence model rather than maintaining duplicate hand-written content tables. No new tooling may move files outside [the layout](../ARCHITECTURE.md) without updating it.
