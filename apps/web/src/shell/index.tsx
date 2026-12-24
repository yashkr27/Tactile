'use client';
import { useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { Quote, useSite } from '../components/site';
import { Offices } from '../components/offices';
import './public.css';
import { store, categories, slugify } from '@tactile/client';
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
  const links = ['Products', 'Services', 'Industries', 'About', 'Testimonials', 'Contact'].map(
    (name) => {
      const url = name === 'Testimonials' ? '/#testimonials' : '/' + name.toLowerCase();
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
    <>
      <a className="sr-only focus:not-sr-only" href="#main">
        Skip to content
      </a>
      <header className="mast" id="top">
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
      <main id="main" className="public">
        {children}
      </main>
      <footer className="foot">
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <Link href="/" className="foot-logo">
                <Image
                  width={192}
                  height={62}
                  alt="Tactile home"
                  src="/brand/logo1-removebg.webp"
                  unoptimized
                />
              </Link>
              <p>
                Software licensing, infrastructure and technical support for organisations across
                India since 2017.
              </p>
              <a href={'mailto:' + settings.email}>{settings.email}</a>
              {settings.phones.map((n) => (
                <a key={n} href={'tel:' + n.replace(/[^0-9+]/g, '')}>
                  {n}
                </a>
              ))}
            </div>
            <div>
              <h2>Products</h2>
              {categories.map((c) => (
                <Link key={c} href={'/products?category=' + slugify(c)}>
                  {c}
                </Link>
              ))}
            </div>
            <div>
              <h2>Company</h2>
              <Link href="/about">About Tactile</Link>
              <Link href="/services">IT services</Link>
              <Link href="/industries">Industries</Link>
              <Link href="/#testimonials">Testimonials</Link>
              <Link href="/contact">Contact us</Link>
              <Link href="/contact?type=quote">Request a quote</Link>
            </div>
            <div>
              <h2>Our offices</h2>
              <Offices />
            </div>
          </div>
          <div className="bar foot-base">
            <span>
              © {new Date().getFullYear()} {settings.companyName}
            </span>
            <Link href="/privacy">Privacy notice</Link>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
