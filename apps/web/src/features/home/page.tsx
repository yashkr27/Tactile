'use client';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { categories, sectors, sectorKeys, liveItems, data, slugify } from '@tactile/client';
import { Call, Section, Tile, Listing, useSite } from '../../components/site';
export default function Home() {
  const s = useSite(),
    hero = data(
      s.records.find((r) => r.id === 'home')!,
      true,
    ),
    products = liveItems(s, 'product'),
    services = liveItems(s, 'service');
  return (
    <>
      <Section tone="hero">
        <div className="split">
          <div>
            <div className="ey">Enterprise IT / India</div>
            <h1>{hero.summary}</h1>
            <p>{hero.details}</p>
            <div className="row">
              <Link className="btn" href="/products">
                Explore products <ArrowRight size={18} />
              </Link>
              <Link className="btn alt" href="/contact?type=quote">
                Request a quote
              </Link>
            </div>
          </div>
          <Image
            priority
            className="art"
            width={500}
            height={470}
            alt=""
            src="/brand/fingerprint.svg"
          />
        </div>
      </Section>
      <Section>
        <div className="bar">
          <h2>Explore by category</h2>
          <Link href="/products">
            All products <ArrowRight size={18} />
          </Link>
        </div>
        <div className="tiles">
          {categories.map((title, j) => {
            const items = products.filter((x) => x.group === j);
            return items.length ? (
              <Tile
                key={title}
                icon={j}
                title={title}
                description={items
                  .map((x) => x.name)
                  .slice(0, 3)
                  .join(', ')}
                to={'/products?category=' + slugify(title)}
              />
            ) : null;
          })}
        </div>
      </Section>
      <Section tone="tint">
        <div className="bar">
          <h2>How we can help</h2>
          <Link href="/services">All services →</Link>
        </div>
        <div className="tiles">
          {services.slice(0, 3).map((item) => (
            <Listing key={item.slug} item={item} service />
          ))}
        </div>
      </Section>
      <Section>
        <h2>Who we work with</h2>
        {sectors.map((x, j) => (
          <Link className="rule" key={x} href={'/industries#' + sectorKeys[j]}>
            <span className="bar">
              {x}
              <ArrowUpRight />
            </span>
          </Link>
        ))}
      </Section>
      <Call />
    </>
  );
}
