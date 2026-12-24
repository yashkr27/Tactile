'use client';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, MessageSquareText, Network, Headset } from 'lucide-react';
import { categories, liveItems, data, slugify } from '@tactile/client';
import { Call, Section, useSite } from '../../components/site';
import { Illustration } from '../../components/illustration';
import { Brand } from '../../components/brand';

const clients = [
  ['IIM Calcutta', 'iim-calcutta.png'],
  ['IIT Bhilai', 'iit-bhilai.svg'],
  ['KIIT', 'kiit.svg'],
  ['IIM Sambalpur', 'iim-sambalpur.svg'],
  ['IIT Patna', 'iit-patna.png'],
  ['NIT Rourkela', 'nit-rourkela.png'],
  ['BIT Mesra', 'bit-mesra.png'],
  ['VSSUT, Burla', 'vssut.svg'],
  ['MNNIT Allahabad', 'mnnit.png'],
  ['CSIR India', 'csir.png'],
  ['FirstCry', 'firstcry.svg'],
  ['Odisha Power Transmission Corporation', 'optcl.png'],
  ['Rashmi Group', 'rashmi.png'],
  ['Odisha Power Generation Corporation', 'opgc.jpg'],
  ['ESSPL', 'esspl.png'],
] as const;
const steps = [
  {
    icon: MessageSquareText,
    title: 'Choose the right tools',
    body: 'Tell us who needs access and what they do. We compare editions, licences and equipment for your team.',
  },
  {
    icon: Network,
    title: 'Set up your systems',
    body: 'We source the products, install them and connect them to the applications and networks you already use.',
  },
  {
    icon: Headset,
    title: 'Get ongoing support',
    body: 'After rollout, we troubleshoot issues, maintain your systems and help plan upgrades as your needs change.',
  },
];

export default function Home() {
  const s = useSite(),
    hero = data(
      s.records.find((r) => r.id === 'home')!,
      true,
    ),
    products = liveItems(s, 'product');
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
          <Illustration className="print">
            <Image
              priority
              className="art"
              width={500}
              height={470}
              alt=""
              src="/brand/fingerprint.svg"
            />
          </Illustration>
        </div>
      </Section>
      <Section tone="showcase">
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
                className="card family"
                href={'/products?category=' + slugify(title)}
              >
                <div className="bar">
                  <h3>{title}</h3>
                  <ArrowUpRight size={19} />
                </div>
                <div className="brand-line">
                  {items.slice(0, 3).map((item) => (
                    <span key={item.slug}>
                      <Brand item={item} named />
                    </span>
                  ))}
                </div>
              </Link>
            ) : null;
          })}
        </div>
      </Section>
      <Section tone="journey">
        <div className="ey">Our services</div>
        <div className="bar">
          <h2>From selection to support</h2>
          <Link href="/services">
            Explore services <ArrowRight size={18} />
          </Link>
        </div>
        <ol className="tiles">
          {steps.map(({ icon: Icon, title, body }) => (
            <li key={title}>
              <Icon size={28} />
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <section id="clients" tabIndex={-1}>
        <div className="wrap">
          <h2>Our clients</h2>
          <ul className="clients">
            {clients.map(([name, file]) => (
              <li key={name}>
                <Image
                  src={'/brand/' + file}
                  alt=""
                  width={160}
                  height={76}
                  unoptimized
                  className={name === 'ESSPL' ? 'reverse' : ''}
                />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Call />
    </>
  );
}
