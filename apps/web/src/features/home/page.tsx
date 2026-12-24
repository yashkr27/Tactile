'use client';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { categories, liveItems, data, slugify } from '@tactile/client';
import { Brand } from '../../components/brand';
import { Section, useSite } from '../../components/site';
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
      <Section tone="shelf">
        <div className="bar">
          <h2>Products by category</h2>
          <Link href="/products">
            All products <ArrowRight size={18} />
          </Link>
        </div>
        <div className="tiles">
          {categories.map((title, j) => {
            const items = products.filter((x) => x.group === j);
            return items.length ? (
              <Link
                key={title}
                href={'/products?category=' + slugify(title)}
                className="card category"
              >
                <div className="bar">
                  <h3>{title}</h3>
                  <ArrowUpRight size={19} />
                </div>
                <div className="marks">
                  {items.slice(0, 3).map((item) => (
                    <Brand item={item} key={item.slug} labelled />
                  ))}
                </div>
              </Link>
            ) : null;
          })}
        </div>
      </Section>
      <Section tone="journey">
        <div className="split">
          <div>
            <div className="ey">IT services</div>
            <h2>From choosing a licence to supporting your team</h2>
            <Link href="/services">
              View all services <ArrowRight size={18} />
            </Link>
          </div>
          <div>
            {[
              [
                'software-licensing',
                'Compare licences',
                'Find the right edition for your users, devices and budget.',
              ],
              [
                'cloud-infrastructure',
                'Plan the rollout',
                'Connect new applications and cloud resources to existing systems.',
              ],
              [
                'technical-support',
                'Get ongoing support',
                'Resolve configuration issues and keep your tools working.',
              ],
            ].map(
              ([slug, title, summary], i) =>
                services.some((x) => x.slug === slug) && (
                  <Link key={slug} href={'/services/' + slug} className="step">
                    <span>0{i + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{summary}</p>
                    </div>
                    <ArrowUpRight size={20} />
                  </Link>
                ),
            )}
          </div>
        </div>
      </Section>
      <section id="testimonials" className="refs">
        <div className="wrap bar">
          <div>
            <h2>Testimonials</h2>
            <p>
              Interested in hearing from organisations in your sector? Ask our team about available
              client references.
            </p>
          </div>
          <Link className="btn" href="/contact?type=reference">
            Request a reference <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
