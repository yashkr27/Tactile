'use client';
import { useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { Quote, useSite } from '../components/site';
import { store } from '@tactile/client';
export function PublicSurfaceShell({ children }: { children: ReactNode }) {
  const path = usePathname(),
    [open, setOpen] = useState(false),
    { settings } = useSite();
  useEffect(() => store().attachCrossTabSync(), []);
  useEffect(() => {
    setOpen(false);
  }, [path]);
  useEffect(() => {
    if (!open) return;
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        document.getElementById('toggle')?.focus();
      }
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [open]);
  const links = ['Products', 'Services', 'Industries', 'About', 'Contact'].map((name) => {
    const url = '/' + name.toLowerCase();
    return (
      <Link
        key={name}
        onClick={() => setOpen(false)}
        className={path.startsWith(url) ? 'on' : ''}
        aria-current={path === url ? 'page' : undefined}
        href={url}
      >
        {name}
      </Link>
    );
  });
  return (
    <>
      <a className="sr-only focus:not-sr-only" href="#main">
        Skip to content
      </a>
      <header>
        <div className="wrap">
          <div className="bar">
            <Link href="/" onClick={() => setOpen(false)}>
              <Image
                className="logo"
                src="/brand/logo1-removebg.webp"
                alt="Tactile home"
                width={283}
                height={92}
                unoptimized
              />
            </Link>
            <nav className="row">{links}</nav>
            <div className="desktop">
              <Quote />
            </div>
            <button
              className="mobile"
              id="toggle"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
          {open && (
            <nav className="menu open">
              {links}
              <Link className="btn" href="/contact?type=quote" onClick={() => setOpen(false)}>
                Request a quote
              </Link>
            </nav>
          )}
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="band">
        <div className="wrap bar">
          <div>
            <b>{settings.companyName}</b>
            <p>
              {settings.email} · {settings.phones.join(' · ')}
            </p>
          </div>
          <div className="row">
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
