import { logoTokens } from '@tactile/tokens';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

export interface PublicSurfaceShellProps {
  children: ReactNode;
}

/**
 * Phase 1 public surface shell scaffold.
 * Reserves the documented masthead height and logo clear space (docs/design.md)
 * and keeps staff routes strictly out of public navigation (AGENTS.md).
 */
export function PublicSurfaceShell({ children }: PublicSurfaceShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--white)] text-[var(--ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-control)] focus:bg-[var(--white)] focus:px-4 focus:py-2 focus:text-[var(--ink)] focus:shadow-md"
      >
        Skip to main content
      </a>

      <header className="border-b border-[var(--line)] bg-[var(--white)]">
        <div className="mx-auto flex min-h-[var(--masthead-height-compact)] max-w-[var(--container-public-max)] items-center justify-between px-4 md:px-8 lg:min-h-[var(--masthead-height-desktop)] lg:px-12">
          <Link
            href="/"
            aria-label="Tactile home"
            className="inline-flex items-center bg-[var(--white)] p-3"
          >
            <Image
              src="/brand/logo1-removebg.webp"
              alt="Tactile"
              width={logoTokens.intrinsicWidth}
              height={logoTokens.intrinsicHeight}
              priority
              className="h-auto w-[168px] lg:w-[200px]"
            />
          </Link>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="bg-[var(--ink)] text-[var(--white)]">
        <div className="mx-auto max-w-[var(--container-public-max)] px-4 py-10 md:px-8 lg:px-12">
          <p className="text-[0.875rem] leading-5">
            Tactile Software &amp; Solutions Pvt. Ltd. · info@tactilesoftware.in · +91 9793203322 ·
            +91 9830131018
          </p>
        </div>
      </footer>
    </div>
  );
}
