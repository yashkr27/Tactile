import { PublicSection } from '@tactile/rendering';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  StatusBadge,
} from '@tactile/ui';
import { CheckCircle2 } from 'lucide-react';

/**
 * Phase 1 route scaffold verifying @tactile/web, @tactile/rendering,
 * @tactile/ui, @tactile/tokens, Tailwind CSS, Lucide icons, and Motion.
 * Individual public templates will be implemented in Phase 2+.
 */
export function PublicScaffoldRoute() {
  return (
    <PublicSection sectionId="phase-1-scaffold" surface="wash">
      <div className="max-w-[var(--prose-max-width)]">
        <StatusBadge tone="success">
          <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Phase 1 Scaffold Active</span>
        </StatusBadge>

        <h1 className="mt-4 font-[var(--font-display)] text-[2rem] font-bold leading-[2.375rem] tracking-[-0.025em] text-[var(--ink)] lg:text-[3rem] lg:leading-[3.5rem]">
          Tactile V1 monorepo baseline
        </h1>

        <p className="mt-4 text-[1.125rem] leading-7 text-[var(--muted)] lg:text-[1.25rem] lg:leading-8">
          Shared design tokens, accessible UI primitives, rendering boundaries, and single-origin
          routing adapters are configured for Tactile Software &amp; Solutions Pvt. Ltd.
        </p>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Architecture readiness</CardTitle>
            <CardDescription>
              Public and admin surfaces share one origin with strict ESLint-enforced workspace
              boundaries and zero backend or database dependencies.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-[0.875rem] leading-5 text-[var(--muted)]">
              Individual public and admin page templates are intentionally deferred until Phase 2.
            </p>
          </CardContent>
        </Card>
      </div>
    </PublicSection>
  );
}
