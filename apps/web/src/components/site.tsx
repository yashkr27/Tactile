'use client';
import { useSyncExternalStore, type ReactNode } from 'react';
import Link from 'next/link';
import {
  Cloud,
  PenTool,
  ChartNoAxesCombined,
  ShieldCheck,
  Monitor,
  Video,
  ArrowUpRight,
  ArrowRight,
  Layers,
  Headphones,
  CodeXml,
} from 'lucide-react';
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
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <Section tone="tint">
      <div className="ey">{label}</div>
      <h1>{title}</h1>
      <div className="lead">{description}</div>
    </Section>
  );
}
export function Tile({
  title,
  description,
  to,
  icon,
}: {
  title: string;
  description: string;
  to: string;
  icon: number;
}) {
  const Icon =
    [Cloud, PenTool, ChartNoAxesCombined, ShieldCheck, Monitor, Video, Layers, Headphones, CodeXml][
      icon
    ] ?? Layers;
  return (
    <Link href={to} className="card">
      <div className="bar">
        <span className="ic">
          <Icon />
        </span>
        <ArrowUpRight size={20} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </Link>
  );
}
export function Listing({ item, service = false }: { item: Item; service?: boolean }) {
  return (
    <Tile
      title={item.name}
      description={item.summary}
      to={'/' + (service ? 'services' : 'products') + '/' + item.slug}
      icon={service ? ([6, 0, 7, 8][item.group] ?? 6) : item.group}
    />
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
