import * as LabelPrimitive from '@radix-ui/react-label';
import type { ComponentProps, InputHTMLAttributes } from 'react';
import { cn } from '../lib/cn';

export function Label({ className, ...props }: ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      className={cn(
        'block text-[0.875rem] font-medium leading-5 text-[var(--ink)] peer-disabled:cursor-not-allowed peer-disabled:text-[var(--muted)]',
        className,
      )}
      {...props}
    />
  );
}

export function Input({
  className,
  type = 'text',
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type={type}
      className={cn(
        'flex min-h-[48px] w-full rounded-[var(--radius-control)] border border-[var(--control)] bg-[var(--white)] px-3.5 py-2.5 text-[1rem] leading-[1.625rem] text-[var(--ink)]',
        'placeholder:text-[var(--muted)]',
        'focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]',
        'disabled:cursor-not-allowed disabled:bg-[var(--wash)] disabled:text-[var(--muted)]',
        'aria-[invalid=true]:border-[var(--danger)]',
        className,
      )}
      {...props}
    />
  );
}
