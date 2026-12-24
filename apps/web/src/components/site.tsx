'use client';
import { useSyncExternalStore, type ReactNode } from 'react';
import { Brand } from './brand';
import Link from 'next/link';
import { ShieldCheck, ArrowUpRight, ArrowRight, Layers, Headphones, CodeXml } from 'lucide-react';
import { serverState, browserState, subscribe, type Item } from '@tactile/client';
export const useSite = () => useSyncExternalStore(subscribe, browserState, serverState).snapshot;
export function Section({ children, tone = '' }: { children: ReactNode; tone?: string }) {
  return (
    <section className={tone}>
      <div className="wrap">{children}</div>
    </section>
  );
}
export function Intro({
  label,
  product,
  title,
  description,
}: {
  label: string;
  product?: Item;
  title: string;
  description: string;
}) {
  return (
    <Section tone="page-intro">
      {product && (
        <div className="intro-logo">
          <Brand item={product} />
        </div>
      )}
      <div className="ey">{label}</div>
      <h1>{title}</h1>
      <div className="lead">{description}</div>
    </Section>
  );
}
export function Listing({ item, service = false }: { item: Item; service?: boolean }) {
  const Icon = [Layers, ShieldCheck, Headphones, CodeXml][item.group] ?? Layers;
  return (
    <Link
      className={'card listing ' + (service ? 'work' : 'product')}
      href={'/' + (service ? 'services' : 'products') + '/' + item.slug}
    >
      <div className="bar">
        {service ? (
          <span className="ic">
            <Icon />
          </span>
        ) : (
          <Brand item={item} />
        )}
        <ArrowUpRight size={20} />
      </div>
      <h3>{item.name}</h3>
      <p>{item.summary}</p>
    </Link>
  );
}
export function Quote({ slug }: { slug?: string }) {
  return (
    <Link className="btn" href={'/contact?type=quote' + (slug ? '&product=' + slug : '')}>
      Request a quote <ArrowUpRight size={18} />
    </Link>
  );
}
export function Call() {
  return (
    <Section tone="tint">
      <div className="bar">
        <h2>Have a requirement in mind?</h2>
        <Link className="btn" href="/contact?type=general">
          Discuss a requirement <ArrowRight size={18} />
        </Link>
      </div>
    </Section>
  );
}
