import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../lib/cn';

export const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold',
    'rounded-[var(--radius-control)] text-[1rem] leading-[1.375rem]',
    'transition-colors duration-[var(--duration-color)] ease-out',
    'focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]',
    'disabled:pointer-events-none disabled:bg-[var(--wash)] disabled:text-[var(--muted)] disabled:border-[var(--line)]',
  ].join(' '),
  {
    variants: {
      variant: {
        primary:
          'bg-[var(--action)] text-[var(--white)] hover:bg-[var(--hover)] active:bg-[var(--ink)]',
        secondary:
          'border border-[var(--action)] bg-[var(--white)] text-[var(--action)] hover:bg-[var(--tint)] active:bg-[var(--wash)]',
        quiet: 'bg-[var(--tint)] text-[var(--ink)] hover:bg-[var(--line)] active:bg-[var(--wash)]',
        ghost: 'bg-transparent text-[var(--action)] hover:bg-[var(--tint)] active:bg-[var(--wash)]',
        danger: 'bg-[var(--danger)] text-[var(--white)] hover:opacity-90 active:opacity-80',
      },
      size: {
        default: 'min-h-[48px] px-5 py-3',
        compact: 'min-h-[44px] px-4 py-2.5 text-[0.875rem] leading-5',
        icon: 'min-h-[44px] min-w-[44px] p-2.5',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  pending?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  pending = false,
  disabled,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button';

  if (asChild) {
    return (
      <Comp className={cn(buttonVariants({ variant, size }), className)} {...props}>
        {children}
      </Comp>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {pending ? (
        <Loader2
          className="h-5 w-5 animate-spin motion-reduce:animate-none"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      ) : null}
      {children}
    </button>
  );
}
