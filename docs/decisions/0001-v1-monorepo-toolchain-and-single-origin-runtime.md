# ADR-0001: V1 monorepo toolchain and single-origin Next.js runtime

- **Status**: Accepted
- **Date**: 23 December 2026
- **Scope**: V1 interactive frontend demo (`develop`, `main`, `feature/*`)

## Context

The Tactile V1 delivery phase requires an interactive browser-only frontend covering 10 public templates (`/`, `/products`, `/products/{slug}`, `/services`, `/services/{slug}`, `/industries`, `/about`, `/contact`, `/privacy`, `404`) and 9 admin templates (`/admin`, `/admin/dashboard`, `/admin/content`, `/admin/content/{id}`, `/admin/preview/{revision}`, `/admin/media`, `/admin/content/{id}/history`, `/admin/staff`, `/admin/settings`).

Four constraints across the governing documents created architectural conflicts that must be resolved before scaffolding:

1. **Single Vercel project & same origin vs. separate apps**: `AGENTS.md` requires both public and admin experiences to deploy in one Vercel project on the same origin so browser-local state (`localStorage` key `tactile.demo.v1`, `sessionStorage` active persona, and cross-tab `storage` events) works seamlessly across both surfaces, including direct loads and refreshes on nested dynamic paths. Meanwhile, `ARCHITECTURE.md` places public features under `apps/web` and admin features under `apps/admin` and prohibits direct app-to-app imports.
2. **File-based routing adapter**: `ARCHITECTURE.md` specifies `src/routes/` for route registration and requires recording an adapter before scaffolding any framework that uses file-based routing (Next.js App Router `src/app/`).
3. **Root configuration allowlist**: `ARCHITECTURE.md` requires explicitly naming all root configuration files before adding them.
4. **V1 browser store ownership**: `ARCHITECTURE.md` defines `packages/client` as the typed transport boundary depending only on `packages/contracts`, while V1 uses deterministic fixtures and browser-local storage with zero backend APIs or databases.

## Decision

### 1. Workspace and build toolchain

- **Package manager**: `pnpm` workspaces (`pnpm-workspace.yaml`, single `pnpm-lock.yaml`).
- **Task orchestration**: Turborepo (`turbo.json`) running `dev`, `build`, `lint`, `typecheck`, `format:check`, and `test` across workspaces.
- **Language & quality**: Strict TypeScript (`tsconfig.json` + shared presets in `tooling/config/`), ESLint flat config (`eslint.config.mjs` + shared rules in `tooling/config/`), and Prettier (`prettier.config.mjs`, `.prettierignore`).
- **No V2 infrastructure**: `apps/api/` and `database/` are omitted in V1. No databases, server APIs, real authentication, or external CMS packages are installed.

### 2. Single-origin Next.js App Router runtime with isolated admin boundary

- `apps/web` (`@tactile/web`) is the single Next.js App Router application built and deployed to Vercel, serving both public routes (`/`, `/products`, ...) and admin routes (`/admin`, `/admin/*`) from one origin in both local development (`http://localhost:3000`) and Vercel previews/production.
- `apps/admin` (`@tactile/admin`) remains an independent workspace package containing all admin feature modules (`apps/admin/src/features/*`), admin shells (`apps/admin/src/shell/`), admin-only components (`apps/admin/src/components/`), and admin route composition (`apps/admin/src/routes/`). Next.js transpiles `@tactile/admin` via `transpilePackages`.
- **Narrow V1 mount exception**: Only thin Next.js App Router adapter files under `apps/web/src/app/admin/**` are permitted to import public entry points exported by `@tactile/admin` (`@tactile/admin/routes/*`, `@tactile/admin/shell`).
- **Enforced isolation**:
  - `apps/web/src/features/**`, `apps/web/src/shell/**`, `apps/web/src/components/**`, `apps/web/src/routes/**`, and `apps/web/src/app/(public)/**` MUST NEVER import from `@tactile/admin` or `apps/admin`.
  - `apps/admin/**` MUST NEVER import from `@tactile/web` or `apps/web`.
  - Neither app may import another feature's internals or bypass package entry points.
  - These boundaries are enforced automatically by ESLint `no-restricted-imports` rules in `tooling/config/`.

### 3. Next.js App Router file-based routing adapter

- `apps/web/src/app/` serves strictly as the Next.js App Router adapter layer:
  - `apps/web/src/app/(public)/**` adapts public routes to `apps/web/src/shell/` and `apps/web/src/routes/`, which compose `apps/web/src/features/{page}/page.tsx`.
  - `apps/web/src/app/admin/**` adapts `/admin/*` routes to `@tactile/admin` route adapters and shells, which compose `apps/admin/src/features/{page}/page.tsx`.
- Files inside `apps/web/src/app/` contain only Next.js metadata exports, layout composition, param extraction, and delegation to route modules—no domain state, business logic, or page-specific UI.

### 4. V1 browser-local demo store in `packages/client`

- `@tactile/client` owns the V1 shared browser-local demo store (`localStorage` key `tactile.demo.v1`, `sessionStorage` active persona key, in-memory fallback when storage is unavailable or corrupted, same-tab subscriber notifications, cross-tab `storage` event listeners, and targeted Reset demo), depending solely on `@tactile/contracts`.
- In V2, the store adapter can be replaced with HTTP transport calling `apps/api` without changing consumer imports.

### 5. Single Vercel deployment configuration

- One Vercel project deploys both `develop` (preview) and `main` (production) with Vercel **Root Directory** set to `apps/web`, governed by `apps/web/vercel.json` (`framework: "nextjs"`, `installCommand: "pnpm install --frozen-lockfile"`, `buildCommand: "cd ../.. && pnpm turbo run build --filter=@tactile/web"`).
- Every build outputs both public and admin routes on one origin with full App Router support for nested dynamic URLs.

### 6. Permitted root configuration files

The following root configuration files are added to the `ARCHITECTURE.md` allowlist:
`package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `turbo.json`, `tsconfig.json`, `eslint.config.mjs`, `prettier.config.mjs`, `.prettierignore`, `.gitignore`, `.editorconfig`, `.gitattributes`, `.env.example`.

## Alternatives considered

1. **Next.js Multi-Zones (two separate Next.js servers for `apps/web` and `apps/admin`)**: Rejected for V1 because Vercel Multi-Zones requires two separate Vercel projects (violating the single Vercel project requirement), and running two local dev ports breaks same-origin `localStorage` and cross-tab `storage` event synchronisation.
2. **Static HTML export (`output: 'export'`) merged into one output folder**: Rejected because V1 supports client-created products and revisions navigated via dynamic slugs/IDs (`/products/{slug}`, `/admin/content/{id}`, `/admin/preview/{revision}`), which must survive direct loads and refreshes.
3. **Collapsing `apps/admin` into `apps/web/src/features/admin/`**: Rejected because it breaks the documented `ARCHITECTURE.md` page mapping and makes removing the demo portal for a static public handoff error-prone.

## Impact

- Preserves every feature directory path in `ARCHITECTURE.md`'s 19-route mapping table (`apps/web/src/features/*` and `apps/admin/src/features/*`) and all five allowed shared packages (`tokens`, `contracts`, `ui`, `client`, `rendering`).
- Enables clean static-site handoff after V1 review by removing `apps/web/src/app/admin/**` and the `@tactile/admin` dependency without touching public feature code.
- Enables a seamless V2 split into independent deployments if a production CMS is later chosen.
- Requires amending `ARCHITECTURE.md` and `docs/TECH_STACK.md` prior to scaffolding.
