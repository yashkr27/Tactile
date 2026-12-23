# Tactile

Public website, staff CMS and supporting API for Tactile Software & Solutions Pvt. Ltd.

This repository contains the V1 documentation baseline and Phase 1 monorepo scaffold (Next.js App Router, TypeScript, Tailwind CSS, Turborepo, pnpm workspaces, shadcn/ui, Lucide React and Motion). See [ADR-0001](docs/decisions/0001-v1-monorepo-toolchain-and-single-origin-runtime.md) and [ADR-0002](docs/decisions/0002-design-system-tailwind-shadcn-lucide-motion.md) for the recorded architecture decisions.

## Workspace commands

Require Node.js `>=22` and `pnpm@10.28.2`.

```bash
pnpm install        # Install workspace dependencies
pnpm dev            # Run Next.js App Router dev server on http://localhost:3000 (/ and /admin)
pnpm lint           # Run ESLint + architectural import-boundary checks across all workspaces
pnpm typecheck      # Run strict TypeScript checks across all workspaces
pnpm format:check   # Verify Prettier formatting
pnpm build          # Run Turborepo production build (@tactile/web)
```

### Single Vercel deployment

Connect one Vercel project to this repository with **Root Directory** set to `apps/web` (Vercel reads `apps/web/vercel.json`, installs from the monorepo root with `pnpm install --frozen-lockfile`, and runs `pnpm turbo run build --filter=@tactile/web`). Both `develop` (preview) and `main` (production) serve public (`/`) and admin (`/admin/*`) routes from the same origin.

## Current scope

**V1 is a design demo for ten public and nine admin templates.** Start with the [delivery plan](docs/IMPLEMENTATION_PLAN.md) and [contributor instructions](AGENTS.md). The planned interactive admin demo uses browser-local sample content. Enter at `/admin` and continue to `/admin/dashboard`. The company can choose a static public site after the demo. A working CMS, PostgreSQL and integrations are optional V2 decisions. The original [design system](docs/design.md) remains in effect.

## V2 planning documents

[Technology choices](docs/TECH_STACK.md) · [CMS options](docs/CMS.md) · [Persistence](docs/DATABASE.md) · [API contracts](docs/API.md) · [Security and privacy](docs/SECURITY.md)

## Start here

1. Read [the monorepo architecture](ARCHITECTURE.md) before creating files.
2. Review [functional requirements](docs/Tactile_Website_Requirements.md) and [the master specification](docs/spec.md).
3. Open the target page’s spec.md from the master index. It governs that page’s implementation and tests.
4. Apply [the design system](docs/design.md) and use the [content library](docs/Tactile_Content_Library.md) for approved copy.

The baseline covers [10 public templates](docs/public/) and [9 CMS templates](docs/admin/). The two CMS roles are Administrator and Editor. See the architecture for the complete URL-to-folder mapping and the change checklist.
