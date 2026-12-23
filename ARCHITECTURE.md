# Tactile monorepo architecture

Version 1.2 · 23 December 2026 · Repository layout contract

All public website, staff CMS and server work belongs in this repository. This contract fixes file locations and dependency boundaries. It leaves language, framework, package manager, CMS provider and deployment topology open. Three application directories describe responsibilities and can ship together.

## Release boundary

V1 covers interactive public and admin demo screens on one Vercel origin. Follow [AGENTS.md](AGENTS.md) for local state and branch rules. If a static site is selected after review, ship only approved public pages and assets. Omit admin mockups, private data, server modules and database infrastructure. The full application boundaries below apply only to an approved V2 CMS build. See [the delivery plan](docs/IMPLEMENTATION_PLAN.md). Any CMS-specific layout change requires a decision record before implementation.

## Root allowlist

Create a reserved directory only when its first tracked file is needed. The documentation baseline contains README.md, ARCHITECTURE.md, AGENTS.md and docs/. Git does not preserve empty directories. Do not add empty placeholders or generated exports.

| Root path | Owner and permitted contents |
| --- | --- |
| AGENTS.md | Contributor instructions and phase rules |
| README.md | Entry point and links to the governing documents |
| ARCHITECTURE.md | Canonical layout, dependency rules and change process |
| docs/ | Specifications, content references and approved documentation assets |
| apps/ | Application entry points and features. Only web, admin and api |
| packages/ | Shared code. Only ui, tokens, contracts, client and rendering |
| database/ | migrations/, schema/ and seeds/ with synthetic data only |
| tests/ | e2e/public/, e2e/admin/, integration/ and fixtures/ for cross-application checks |
| infra/ | Deployment definitions under environments/ or shared modules under modules/ |
| tooling/ | Repository tasks under scripts/ and shared tool settings under config/ |
| .github/ | Automation under workflows/ and review templates |
| Root configuration | `.gitignore`, `.editorconfig`, `.gitattributes`, `.env.example`, `package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `turbo.json`, `tsconfig.json`, `eslint.config.mjs`, `prettier.config.mjs`, and `.prettierignore` (see [ADR-0001](docs/decisions/0001-v1-monorepo-toolchain-and-single-origin-runtime.md)). Name additional required files here before adding them. |

No independent frontend/, backend/, client/, server/, shared/, src/ or assets/ at root. Introduce a new root or package only with an amendment to this file. Never track secrets, real environment files, customer submissions, private approval evidence, dependency caches, generated builds, database dumps or CMS uploads.

## Documentation and authority

| Path | Governs |
| --- | --- |
| docs/IMPLEMENTATION_PLAN.md | Delivery phases and acceptance gates |
| docs/TECH_STACK.md, docs/CMS.md | Technology options and CMS decision test |
| docs/DATABASE.md, docs/API.md, docs/SECURITY.md | Proposed V2 persistence, integration and security contracts |
| docs/Tactile_Website_Requirements.md | Scope, roles and release acceptance IDs |
| docs/Tactile_Content_Library.md | Company copy and source guidance. Internal editorial notes are not public website copy. |
| docs/design.md | Typography, palette, layout, accessibility and component states |
| docs/spec.md | Routes, shared components, schemas and behaviour across pages |
| docs/public/{page}/spec.md | One public page template and its acceptance checklist |
| docs/admin/{page}/spec.md | One private page template and its acceptance checklist |
| docs/assets/ | Reference artwork, including the original logo |
| docs/decisions/ | Future decisions named NNNN-short-title.md with status, rationale, alternatives and impact |

Use the local page spec as the source of truth for its implementation. It must satisfy the shared contracts and requirements. Resolve conflicts in the governing documents before writing code. Keep public copy, administrator-only evidence and internal notes separate. Never serve the docs directory as application content.

## Page mapping

Use lowercase kebab-case feature IDs. Preserve these IDs even where a URL differs. One row represents one template, including all dynamic instances. In the table below the feature path is relative to apps/ and the spec path is relative to docs/. Route bindings adapt the URL to the feature.

| URL pattern | Specification | Feature directory |
| --- | --- | --- |
| `/` | [public/home/spec.md](docs/public/home/spec.md) | `web/src/features/home/` |
| `/products` | [public/products/spec.md](docs/public/products/spec.md) | `web/src/features/products/` |
| `/products/{slug}` | [public/product-detail/spec.md](docs/public/product-detail/spec.md) | `web/src/features/product-detail/` |
| `/services` | [public/services/spec.md](docs/public/services/spec.md) | `web/src/features/services/` |
| `/services/{slug}` | [public/service-detail/spec.md](docs/public/service-detail/spec.md) | `web/src/features/service-detail/` |
| `/industries` | [public/industries/spec.md](docs/public/industries/spec.md) | `web/src/features/industries/` |
| `/about` | [public/about/spec.md](docs/public/about/spec.md) | `web/src/features/about/` |
| `/contact` | [public/contact/spec.md](docs/public/contact/spec.md) | `web/src/features/contact/` |
| `/privacy` | [public/privacy/spec.md](docs/public/privacy/spec.md) | `web/src/features/privacy/` |
| `unmatched public URL` | [public/not-found/spec.md](docs/public/not-found/spec.md) | `web/src/features/not-found/` |
| `/admin` | [admin/sign-in/spec.md](docs/admin/sign-in/spec.md) | `admin/src/features/sign-in/` |
| `/admin/dashboard` | [admin/dashboard/spec.md](docs/admin/dashboard/spec.md) | `admin/src/features/dashboard/` |
| `/admin/content` | [admin/content/spec.md](docs/admin/content/spec.md) | `admin/src/features/content/` |
| `/admin/content/{id}` | [admin/editor/spec.md](docs/admin/editor/spec.md) | `admin/src/features/editor/` |
| `/admin/preview/{revision}` | [admin/preview/spec.md](docs/admin/preview/spec.md) | `admin/src/features/preview/` |
| `/admin/media` | [admin/media/spec.md](docs/admin/media/spec.md) | `admin/src/features/media/` |
| `/admin/content/{id}/history` | [admin/history/spec.md](docs/admin/history/spec.md) | `admin/src/features/history/` |
| `/admin/staff` | [admin/staff/spec.md](docs/admin/staff/spec.md) | `admin/src/features/staff/` |
| `/admin/settings` | [admin/settings/spec.md](docs/admin/settings/spec.md) | `admin/src/features/settings/` |

## Application boundaries

### apps/web and apps/admin

- `src/routes/` contains only route registration, parameter resolution, guards and composition. Per [ADR-0001](docs/decisions/0001-v1-monorepo-toolchain-and-single-origin-runtime.md), `apps/web/src/app/` is the Next.js App Router file-based routing adapter for the single-origin V1 deployment: `apps/web/src/app/(public)/**` delegates to `apps/web/src/routes/` and `apps/web/src/shell/`, while `apps/web/src/app/admin/**` is the sole permitted V1 mount adapter importing public route/shell entry points from `@tactile/admin`.
- `src/features/{page}/` owns the page entry named `page` with the selected language extension (`.tsx`). Optional children are `components/`, `model/` for state and validation, `data/` for client calls and `tests/` for local tests. A component used by one feature stays here.
- `src/shell/` contains navigation, layouts and providers specific to one app. `src/components/` contains elements reused by several features in the same app. `src/assets/` contains that app’s static resources. Keep application-specific dependencies and build configuration at the application root.
- Never import another feature’s internals. Promote shared logic or UI to the narrowest common owner. A new product is a CMS record using `product-detail`. It never gets its own feature directory.
- Public traffic belongs to `web`. The `/admin` prefix belongs to `admin`. Sign-in remains separate from protected routes. Only Administrator and Editor are permitted. Enforce permissions on every protected server request, regardless of hidden UI. `apps/web` features/shell/routes must never import from `apps/admin`, and `apps/admin` must never import from `apps/web` (enforced by ESLint).

### apps/api

Use src/routes/ for transport adapters, src/platform/ for server-only providers and src/modules/{domain}/ for business behaviour. Allowed domains are identity, content, catalogue, media, publishing, enquiries and settings. Each module owns handlers/, services/, repositories/ and tests/ as needed. Handlers parse and authorise. Services enforce rules. Repositories handle storage. Access another domain through its service interface.

The API owns database access, identity and session verification, private media, publication, delivery and secret-bearing integrations. Only published fields may cross the public boundary. A CMS session does not automatically grant access to customer enquiries. Keep persistence definitions under database/ and use forward-ordered migration names YYYYMMDDHHMM-description with the selected migration extension.

### packages

Each package exposes a public entry under src/ and keeps local tests in tests/. Import package entry points only. The following table defines allowed internal dependencies. Third-party choices require separate review.

| Consumer | Allowed internal dependencies |
| --- | --- |
| apps/web, apps/admin | packages/client, contracts, rendering, ui, tokens |
| apps/api | packages/contracts and database definitions |
| packages/rendering | ui, tokens and contracts. Render the same public sections in live pages and private previews using supplied data. |
| packages/client | contracts. Handle transport and typed failures without embedding secrets. In V1, provides the shared browser-local demo store (`tactile.demo.v1` + `sessionStorage`) under the same typed contract. |
| packages/ui | tokens. Shared accessible controls and approved interface assets live here. |
| packages/tokens | None. Machine-readable values must match docs/design.md. |
| packages/contracts | None. Shared schemas, validation and transport types exclude credentials and storage internals. |

No app-to-app imports (other than the V1 single-origin Next.js route mount adapter in `apps/web/src/app/admin/**` governed by [ADR-0001](docs/decisions/0001-v1-monorepo-toolchain-and-single-origin-runtime.md)), package-to-app imports, dependency cycles or database access from browser code. Move reusable public section views into rendering when adding preview support. Keep data fetching, admin controls and side effects outside those views.

## Example change and review gate

For a product filter change, start at docs/public/products/spec.md. Keep filter state in apps/web/src/features/products/model/, request mapping in its data/ and shared request validation in packages/contracts/src/. The catalogue service owns matching. Cover catalogue behaviour in its local tests and Back navigation in tests/e2e/public/products/.

Before merging any change, check the following.

- [ ] Every changed path has a permitted owner. Update this contract and a decision record before adding a new boundary.
- [ ] Every new route has an index entry, page spec and mapping here. Add a matching tests/e2e/{public|admin}/{page}/ scenario when implementing it.
- [ ] Relative Markdown links and asset references resolve with exact case. Changes to requirements, design tokens or shared contracts are reflected in affected specs.
- [ ] No private data, generated artefacts, duplicate lockfiles, undeclared imports or circular dependencies are introduced.
- [ ] For implementation changes, run affected unit, integration and route acceptance tests. Record results and remaining checks in the change description.

When selecting the toolchain, automate these checks in .github/workflows/ using tooling/scripts/. Until then this is a review checklist. No framework, build command or running application is implied by this baseline.
