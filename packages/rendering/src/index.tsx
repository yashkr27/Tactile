import type { RecordType } from '@tactile/contracts';
import { cn } from '@tactile/ui';
import type { ReactNode } from 'react';

export interface PreviewableSectionProps {
  sectionId: string;
  recordType?: RecordType;
  surface?: 'white' | 'wash';
  className?: string;
  children: ReactNode;
}

/**
 * Pure presentational section wrapper shared between public routes and
 * private admin previews (ARCHITECTURE.md). Keeps data fetching, admin
 * controls and side effects strictly outside section views.
 */
export function PublicSection({
  sectionId,
  surface = 'white',
  className,
  children,
}: PreviewableSectionProps) {
  return (
    <section
      id={sectionId}
      className={cn(
        surface === 'wash' ? 'bg-[var(--wash)]' : 'bg-[var(--white)]',
        'py-10 md:py-16 lg:py-[88px]',
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[var(--container-public-max)] px-4 md:px-8 lg:px-12">
        {children}
      </div>
    </section>
  );
}
