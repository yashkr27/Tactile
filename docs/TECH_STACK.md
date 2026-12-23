# Technology choices

V1 targets one Vercel project with both demo surfaces and browser-local state. Phase 1 scaffolding decisions are recorded in [ADR-0001](decisions/0001-v1-monorepo-toolchain-and-single-origin-runtime.md) and [ADR-0002](decisions/0002-design-system-tailwind-shadcn-lucide-motion.md). A static public site can remain independent of PostgreSQL, authentication and any CMS. V2 persistence, CMS, identity and delivery recommendations remain unapproved.

| Area | V1 selected / V2 candidate | Reason and decision condition |
| --- | --- | --- |
| Workspace | **V1 selected:** TypeScript (strict), pnpm workspaces, Turborepo, ESLint, Prettier | Single lockfile (`pnpm-lock.yaml`), fast task orchestration/caching, enforced monorepo import boundaries (`tooling/config/`). |
| Web & single-origin host | **V1 selected:** Next.js App Router, React (`apps/web`) mounting `@tactile/admin` via `apps/web/src/app/admin/**` | One Vercel deployment and one origin for `/` and `/admin/*` with shared browser-local state; see [ADR-0001](decisions/0001-v1-monorepo-toolchain-and-single-origin-runtime.md). |
| Visual system | **V1 selected:** Tailwind CSS v4, shadcn/ui (Radix), Lucide React, Motion, locally hosted Manrope & Inter WOFF2 | Single theme mapped directly to `@tactile/tokens` (`design.md`); reduced-motion-safe transitions via `MotionConfig`; see [ADR-0002](decisions/0002-design-system-tailwind-shadcn-lucide-motion.md). |
| CMS | **V2 candidate:** Custom administration or self-hosted Payload | Evaluate the same editorial tasks and maintenance cost in CMS.md. Excluded from V1. |
| Server | **V2 candidate:** Next.js handlers with domain services (`apps/api`) | Excluded from V1. Prefer one deployment initially if compatible with access boundaries. |
| Persistence | **V2 candidate:** PostgreSQL and private object storage (`database/`) | Excluded from V1. Relational catalogue, revisions and media references. Select providers after evaluating cost, region, recovery and portability. |
| Identity and delivery | **V2 candidate:** Managed staff identity with MFA and transactional email | Excluded from V1. Evaluate recovery, delivery events and duplicate handling. No account commitments yet. |
| Testing | **V2 candidate:** Vitest, Playwright, GitHub Actions | Cover authorisation, revision changes, accessibility and the buyer journeys. |

## Decisions required before coding

Record selected versions, runtime boundaries, hosting limits, backup ownership, recurring spend and exit plan in docs/decisions/. Use one schema and migration owner. If Payload is selected, use its supported persistence model rather than maintaining duplicate hand-written content tables. No new tooling may move files outside [the layout](../ARCHITECTURE.md) without updating it.
