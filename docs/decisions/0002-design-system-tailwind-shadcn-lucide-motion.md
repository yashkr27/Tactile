# ADR-0002: Design system implementation with Tailwind CSS, shadcn/ui, Lucide React and Motion

- **Status**: Accepted
- **Date**: 23 December 2026
- **Scope**: V1 shared visual system (`packages/tokens`, `packages/ui`, `packages/rendering`, `apps/web`, `apps/admin`)

## Context

`docs/design.md` defines Tactile's exact visual system: 15 colour tokens (`--white` through `--danger`), typography (`Manrope` for public display/headings and `Inter` for body, controls and the entire CMS, served as locally hosted variable WOFF2 files with `swap`), spacing scale, 3px focus rings, WCAG 2.2 AA contrast/keyboard targets, and restrained motion (`140ms` colour transitions, `200ms` drawers, `ease-out`, honouring reduced motion, no autoplay, carousels or scroll-dependent reveals).

`docs/TECH_STACK.md` cautions: *"Match design.md. Avoid a second theme. Prefer CSS transitions for the documented motion."* The selected Phase 1 UI stack includes Tailwind CSS, shadcn/ui, Lucide React, and Motion.

## Decision

1. **Single source of design tokens (`@tactile/tokens`)**:
   - All colour, typography, spacing, layout, radius, focus-ring, and motion tokens from `docs/design.md` live in `packages/tokens` (`src/tokens.css` and typed TypeScript exports in `src/index.ts`).
   - `packages/tokens` has zero internal workspace dependencies.
2. **Single-theme Tailwind CSS v4 + shadcn/ui mapping**:
   - Tailwind CSS v4 `@theme inline` tokens and shadcn/ui semantic variables (`--background`, `--foreground`, `--primary`, `--secondary`, `--muted`, `--destructive`, `--border`, `--input`, `--ring`, `--radius`) alias directly to Tactile's CSS custom properties from `@tactile/tokens`.
   - Default shadcn/ui neutral/zinc colour palettes are never imported or exposed, ensuring there is strictly one visual theme across public and admin surfaces.
3. **Accessible controls in `@tactile/ui`**:
   - `packages/ui` owns `components.json` (shadcn/ui configuration), the `cn` class-merging helper (`clsx` + `tailwind-merge`), and accessible primitives (Radix UI-backed `Button`, `Dialog`, `Input`, `Label`, `Badge`, `Separator`, etc.) styled exclusively with Tactile tokens.
   - Interactive controls meet the documented 44px minimum target size, 48px primary button/input height, 8px/12px radii, and 3px outer focus ring (`--focus` with 2px `--white` offset).
4. **Consistent outline iconography (`lucide-react`)**:
   - `lucide-react` provides outline icons defaulted to `20px` or `24px` with `strokeWidth={1.75}` per `docs/design.md`.
   - Decorative icons must carry `aria-hidden="true"`; icon-only buttons require explicit accessible labels.
5. **Restrained Motion integration (`motion`)**:
   - `motion/react` is configured in `@tactile/ui` with a shared `MotionProvider` wrapping `<MotionConfig reducedMotion="user">` so reduced-motion preferences disable movement globally.
   - Motion presets in `@tactile/ui` are locked to `docs/design.md` (`140ms` colour/micro-feedback, `200ms` drawers/dialogs/panels, `ease-out`).
   - Simple hover/colour transitions remain CSS transitions; autoplay, carousels, and scroll-triggered reveals remain prohibited.
6. **Locally hosted variable WOFF2 typography**:
   - `@fontsource-variable/manrope` and `@fontsource-variable/inter` supply licensed, locally bundled WOFF2 variable fonts with `font-display: swap`.
   - Fonts are bundled locally with zero runtime requests to third-party font CDNs, allowing deterministic offline/sandboxed builds and per-surface loading (`Manrope` + `Inter` on public surfaces; `Inter` only on admin surfaces).

## Alternatives considered

1. **Default shadcn/ui theme with overrides**: Rejected because maintaining two parallel palettes risks visual drift and violates `docs/TECH_STACK.md`.
2. **`next/font/google` build-time downloads**: Rejected because it requires live network access to Google Fonts during `next build`, breaking deterministic offline builds.
3. **CSS-only dialogs and drawers without Radix/Motion**: Rejected because focus trapping, Escape handling, accessible ARIA wiring, and smooth reduced-motion-safe drawer transitions are significantly more reliable with Radix primitives and `MotionConfig`.

## Impact

- Reconciles the requested UI stack (`Tailwind CSS`, `shadcn/ui`, `Lucide React`, `Motion`) with `docs/design.md` and `docs/TECH_STACK.md`.
- Keeps `@tactile/tokens` framework-agnostic and `@tactile/ui` reusable across both `apps/web`, `apps/admin`, and `packages/rendering`.
