'use client';
import { useSyncExternalStore, type ReactNode } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Cloud,
  ShieldCheck,
  Layers,
  ChartNoAxesCombined,
  PenTool,
  Headset,
  Network,
  Database,
  Wrench,
  Workflow,
  Video,
  CodeXml,
  PanelsTopLeft,
  Server,
  BrainCircuit,
  Glasses,
  type LucideIcon,
} from 'lucide-react';
import { ServerIllustration } from './illustration';
import { Brand } from './brand';
import { categories, serverState, browserState, subscribe, type Item } from '@tactile/client';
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
  product,
}: {
  label: string;
  title: string;
  description: string;
  product?: Item;
}) {
  return (
    <Section tone="intro">
      <div>
        <div className="ey">{label}</div>
        <h1>{title}</h1>
        <div className="lead">{description}</div>
      </div>
      {product ? (
        <div className="detail-brand">
          <Brand item={product} />
        </div>
      ) : (
        <ServerIllustration />
      )}
    </Section>
  );
}

const serviceIcons: Record<string, LucideIcon> = {
  'software-licensing': Layers,
  'cloud-infrastructure': Cloud,
  cybersecurity: ShieldCheck,
  'scientific-computing': ChartNoAxesCombined,
  'design-and-visualisation': PenTool,
  'technical-support': Headset,
  'network-and-storage': Network,
  'data-migration': Database,
  'it-maintenance': Wrench,
  'high-availability': Workflow,
  'video-conferencing': Video,
  'software-and-mobile-apps': CodeXml,
  'web-design-and-e-commerce': PanelsTopLeft,
  'domains-and-hosting': Server,
  'ai-and-machine-learning': BrainCircuit,
  'augmented-and-virtual-reality': Glasses,
};

export function Listing({ item, service = false }: { item: Item; service?: boolean }) {
  const Icon = serviceIcons[item.slug] ?? Layers;
  return (
    <Link
      className={'card listing ' + (service ? 'service' : 'product')}
      href={(service ? '/services/' : '/products/') + item.slug}
    >
      <div className="bar">
        {service ? (
          <span className="ic">
            <Icon />
          </span>
        ) : (
          <Brand item={item} />
        )}
        <ArrowUpRight size={19} />
      </div>
      {!service && <small>{categories[item.group]}</small>}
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
