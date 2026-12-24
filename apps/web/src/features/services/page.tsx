'use client';
import { groups, liveItems, slugify } from '@tactile/client';
import { Section, Intro, Listing, useSite, Call } from '../../components/site';
export default function Services() {
  const items = liveItems(useSite(), 'service'),
    rows = groups
      .map((name, i) => ({ name, list: items.filter((x) => x.group === i) }))
      .filter((x) => x.list.length);
  return (
    <>
      <Intro
        label="Services"
        title="IT services"
        description="Compare licences, connect your infrastructure and get technical support after installation."
      />
      <Section tone="directory">
        <div className="row">
          {rows.map((x) => (
            <a className="selectbtn" key={x.name} href={'#' + slugify(x.name)}>
              {x.name}
            </a>
          ))}
        </div>
        {rows.map((x, i) => (
          <div className="compact" key={x.name} id={slugify(x.name)}>
            <h2>
              <span>0{i + 1}</span> {x.name}
            </h2>
            <div className="pair">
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
