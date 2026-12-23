import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  StatusBadge,
} from '@tactile/ui';
import { Layers } from 'lucide-react';

/**
 * Phase 1 route scaffold verifying the isolated @tactile/admin boundary
 * mounted on the same origin under /admin (ADR-0001).
 * Individual admin templates will be implemented in subsequent phases.
 */
export function AdminScaffoldRoute() {
  return (
    <div className="mx-auto max-w-[var(--admin-form-max)]">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge tone="info">
              <Layers className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Phase 1 Scaffold</span>
            </StatusBadge>
            <StatusBadge tone="neutral">@tactile/admin</StatusBadge>
          </div>
          <CardTitle className="mt-2 font-[var(--font-sans)] text-[1.5rem] leading-8 md:text-[1.75rem] md:leading-9">
            Admin workspace boundary ready
          </CardTitle>
          <CardDescription>
            Mounted on the single Vercel origin via the Next.js App Router adapter while keeping
            admin features isolated inside <code>apps/admin</code>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="max-w-[var(--prose-max-width)] text-[0.875rem] leading-5 text-[var(--muted)]">
            No individual admin pages, authentication providers, databases, or CMS backends are
            implemented in Phase 1.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
