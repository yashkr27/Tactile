'use client';
import { Layers, Network, Headset, CodeXml, ArrowDown } from 'lucide-react';
import { groups, liveItems, slugify } from '@tactile/client';
import { Section, Intro, Listing, useSite, Call } from '../../components/site';
export default function Services() {
  const items = liveItems(useSite(), 'service'),
    rows = groups
      .map((name, i) => ({
        name,
        Icon: [Layers, Network, Headset, CodeXml][i] ?? Layers,
        list: items.filter((x) => x.group === i),
      }))
      .filter((x) => x.list.length);
  return (
    <>
      <Intro
        label="Services"
        title="IT services and support"
        description="Compare licences, connect your infrastructure or get help with the systems you already use."
      />
      <Section tone="catalogue services">
        <div className="jump">
          {rows.map((x) => (
            <a className="jump-link" key={x.name} href={'#' + slugify(x.name)}>
              <x.Icon size={22} />
              {x.name}
              <ArrowDown size={16} />
            </a>
          ))}
        </div>
        {rows.map((x, i) => (
          <div className="compact" key={x.name} id={slugify(x.name)}>
            <h2>
              <span>0{i + 1}</span>
              {x.name}
            </h2>
            <div className="tiles">
              {x.list.map((item) => (
                <Listing item={item} key={item.slug} service />
              ))}
            </div>
          </div>
        ))}
      </Section>
      <Call />
    </>
  );
}
