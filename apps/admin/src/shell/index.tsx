import { PUBLIC_ROUTES } from '@tactile/contracts';
import { Button, StatusBadge } from '@tactile/ui';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import type { ReactNode } from 'react';

export interface AdminSurfaceShellProps {
  children: ReactNode;
}

/**
 * Phase 1 shell boundary for the isolated @tactile/admin surface.
 * Uses Inter typography and wash canvas per docs/design.md and carries the
 * required Demo indicator and View website navigation per AGENTS.md.
 */
export function AdminSurfaceShell({ children }: AdminSurfaceShellProps) {
  return (
    <div className="min-h-screen bg-[var(--wash)] font-[var(--font-sans)] text-[var(--ink)]">
      <header className="border-b border-[var(--line)] bg-[var(--white)]">
        <div className="mx-auto flex min-h-[72px] max-w-[var(--container-public-max)] flex-wrap items-center justify-between gap-4 px-4 py-3 md:px-8">
          <div className="flex items-center gap-3">
            <span className="text-[1rem] font-semibold text-[var(--ink)]">
              Tactile Staff Portal
            </span>
            <StatusBadge tone="warning">
              <ShieldCheck className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Demo • Sample data</span>
            </StatusBadge>
          </div>
          <Button asChild variant="secondary" size="compact">
            <a href={PUBLIC_ROUTES.home}>
              <span>View website</span>
              <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </Button>
        </div>
      </header>
      <main
        id="admin-main"
        className="mx-auto max-w-[var(--container-public-max)] px-4 py-10 md:px-8"
      >
        {children}
      </main>
    </div>
  );
}
