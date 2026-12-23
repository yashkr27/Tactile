'use client';
import { useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { Quote } from '../components/site';
import { company, DirectLinks, Offices } from '../components/company';
import { store, categories, groups, slugify } from '@tactile/client';
export function PublicSurfaceShell({ children }: { children: ReactNode }) {
  const path = usePathname(),
    [open, setOpen] = useState(false);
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
  const links = ['Products', 'Services', 'Industries', 'Clients', 'About', 'Contact'].map(
    (name) => {
      const url = name === 'Clients' ? '/#clients' : '/' + name.toLowerCase();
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
    },
  );
  return (
    <div className="public-site">
      <a className="sr-only focus:not-sr-only" href="#main">
        Skip to content
      </a>
      <header className="masthead">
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
            <nav aria-label="Main" className="row">
              {links}
            </nav>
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
            <nav aria-label="Main" className="menu open">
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
        <div className="wrap">
          <div className="directory">
            <div className="identity">
              <Link href="/" className="brand-home">
                <Image
                  className="logo"
                  src="/brand/logo1-removebg.webp"
                  alt="Tactile home"
                  width={283}
                  height={92}
                  unoptimized
                />
              </Link>
              <p>
                Software licensing, IT infrastructure and support for institutions and businesses
                across India since 2017.
              </p>
              <DirectLinks />
            </div>
            <div>
              <h2>Products</h2>
              {categories.map((x) => (
                <a key={x} href={'/products?category=' + slugify(x)}>
                  {x}
                </a>
              ))}
            </div>
            <div>
              <h2>Services</h2>
              {groups.map((x) => (
                <Link key={x} href={'/services#' + slugify(x)}>
                  {x}
                </Link>
              ))}
              <Link href="/services">All services →</Link>
            </div>
            <div>
              <h2>Company</h2>
              <Link href="/about">About Tactile</Link>
              <Link href="/industries">Industries</Link>
              <Link href="/#clients">Our clients</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/contact?type=quote">Request a quote</Link>
            </div>
          </div>
          <Offices />
          <div className="bar legal">
            <span>
              © {new Date().getFullYear()} {company}
            </span>
            <Link href="/privacy">Privacy notice</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
