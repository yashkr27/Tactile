'use client';
import Link from 'next/link';
import { liveItems, categories, groups } from '@tactile/client';
import { Intro, Section, Listing, useSite, Quote } from './site';
import { Check } from 'lucide-react';
export function Detail({ slug, service = false }: { slug: string; service?: boolean }) {
  const s = useSite(),
    item = liveItems(s, service ? 'service' : 'product').find((x) => x.slug === slug),
    kind = service ? 'Services' : 'Products',
    back = <Link href={'/' + kind.toLowerCase()}>← All {kind.toLowerCase()}</Link>;
  if (!item)
    return (
      <Section>
        <h1>Item unavailable</h1>
        {back}
      </Section>
    );
  const related = liveItems(s, service ? 'product' : 'service')
    .filter((x) =>
      service
        ? [
            [0, 1, 2],
            [0, 3, 4, 5],
            [3, 4, 5],
            [0, 1],
          ][item.group]?.includes(x.group)
        : x.group === [0, 0, 0, 1, 2, 1][item.group],
    )
    .slice(0, 3);
  return (
    <>
      <Intro
        product={service ? undefined : item}
        label={kind + ' / ' + (service ? groups : categories)[item.group]}
        title={item.name}
        description={item.summary}
      />
      <Section>
        <div className="split">
          <div>
            <h2>{service ? 'How we help' : 'What you can do'}</h2>
            {item.details.split('|').map((x) => (
              <div className="rule" key={x}>
                <Check size={18} />
                &ensp;{x}
              </div>
            ))}
          </div>
          <div className="card">
            <h3>{service ? 'Before we talk' : 'Compare licensing options'}</h3>
            <p>
              Tell us how many people need access, what tools you use and what you want to change.
            </p>
            {service ? (
              <Link className="btn" href={'/contact?type=service&service=' + slug}>
                Discuss this service →
              </Link>
            ) : (
              <Quote slug={slug} />
            )}
          </div>
        </div>
      </Section>
      <Section tone="tint">
        {related.length > 0 && (
          <>
            <h2>Related {service ? 'products' : 'services'}</h2>
            <div className="tiles">
              {related.map((x) => (
                <Listing key={x.slug} item={x} service={!service} />
              ))}
            </div>
          </>
        )}
        {back}
      </Section>
    </>
  );
}
