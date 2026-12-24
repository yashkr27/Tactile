import { Section, Call } from '../../components/site';
import { company, Offices } from '../../components/company';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const delivery = [
  [
    'Selection',
    'We start with the people who will use the technology, the work they do and the systems they already have.',
  ],
  [
    'Procurement',
    'We compare editions, device requirements and licensing terms, then help you order the right mix of tools.',
  ],
  [
    'Integration',
    'We install applications, configure equipment and connect new tools to your network and existing software.',
  ],
  [
    'Ongoing support',
    'We troubleshoot problems and plan maintenance, upgrades and changes as your team grows.',
  ],
];

export default function About() {
  return (
    <>
      <Section tone="about-hero">
        <div className="split">
          <div>
            <div className="ey">About Tactile</div>
            <h1>
              Rooted in Eastern India.
              <br /> <span>Serving teams nationwide.</span>
            </h1>
            <p>
              Since 2017, {company} has helped universities, government agencies, public sector
              organisations and businesses choose, install and maintain their IT systems.
            </p>
            <div className="row">
              <Link className="btn alt" href="/contact">
                Talk to our team <ArrowRight size={18} />
              </Link>
              <Link href="/#clients">Our clients →</Link>
            </div>
          </div>
          <picture>
            {/* Embedded SVGs do not always inherit the page's motion preference. */}
            <source media="(prefers-reduced-motion: reduce)" srcSet="/brand/kolkata.svg#still" />
            <Image
              priority
              unoptimized
              className="bridge"
              src="/brand/kolkata.svg"
              alt="An illustration of Howrah Bridge in Kolkata"
              width={640}
              height={430}
            />
          </picture>
        </div>
      </Section>
      <Section tone="mission">
        <div className="split">
          <div>
            <div className="ey">Our mission</div>
            <h2>Make technology work for the people who use it.</h2>
            <p>
              A teaching lab may need software for a whole class at once. A business with several
              offices might need secure access to shared files. We start with those practical
              questions before recommending a product.
            </p>
            <h3>Our vision</h3>
            <p>
              We want organisations to be able to adopt new technology while keeping their existing
              work reliable and secure.
            </p>
            <Link href="/industries">Industries we serve →</Link>
          </div>
          <div className="principles">
            <h3>What guides our work</h3>
            {[
              'Plan for what your team will need next.',
              'Take responsibility for the installation.',
              'Explain trade-offs and stay involved after rollout.',
              'Explore different ways to solve the same problem.',
            ].map((x, i) => (
              <div key={x}>
                <strong>{['Desire', 'Responsibility', 'Relations', 'Creativity'][i]}</strong>
                <p>{x}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section tone="tint delivery">
        <div className="bar">
          <h2>How we work with you</h2>
          <Link href="/services">Explore services →</Link>
        </div>
        <ol>
          {delivery.map(([title, copy], i) => (
            <li key={title}>
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="locations">
        <h2>Our offices</h2>
        <Offices />
      </Section>
      <Call />
    </>
  );
}
