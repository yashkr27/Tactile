import { cva, type VariantProps } from 'class-variance-authority';
import type { HTMLAttributes } from 'react';
import { cn } from '../lib/cn';

export const statusBadgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-[var(--radius-control)] border px-2.5 py-1 text-[0.875rem] font-medium leading-5',
  {
    variants: {
      tone: {
        neutral: 'border-[var(--line)] bg-[var(--wash)] text-[var(--ink)]',
        info: 'border-[var(--line)] bg-[var(--tint)] text-[var(--action)]',
        success: 'border-[var(--line)] bg-[var(--white)] text-[var(--success)]',
        warning: 'border-[var(--line)] bg-[var(--white)] text-[var(--warning)]',
        danger: 'border-[var(--line)] bg-[var(--white)] text-[var(--danger)]',
      },
    },
    defaultVariants: {
      tone: 'neutral',
    },
  },
);

export interface StatusBadgeProps
  extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof statusBadgeVariants> {}

export function StatusBadge({ className, tone, children, ...props }: StatusBadgeProps) {
  return (
    <span className={cn(statusBadgeVariants({ tone }), className)} {...props}>
      {children}
    </span>
  );
}
