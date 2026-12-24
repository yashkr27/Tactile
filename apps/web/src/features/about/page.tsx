import { Section, Call } from '../../components/site';
import { Offices } from '../../components/offices';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
const steps = [
  [
    'Selection',
    'We start with the people using the tools. A shared teaching lab and a design studio need different licences, even when they use the same software.',
  ],
  [
    'Procurement',
    'We compare editions, quantities and renewal terms with your purchasing team and arrange the selected licences and equipment.',
  ],
  [
    'Integration',
    'We install and configure your tools, connecting them to the applications, networks and devices you already use.',
  ],
  [
    'Ongoing support',
    'After installation, our team helps resolve configuration issues by phone or video and plans updates as your needs change.',
  ],
];
export default function About() {
  return (
    <>
      <Section tone="story">
        <div className="split">
          <div>
            <div className="ey">About Tactile</div>
            <h1>
              Rooted in Eastern India.
              <br />
              Working across India.
            </h1>
            <p>
              Since 2017, Tactile Software &amp; Solutions Pvt. Ltd. has helped universities, public
              institutions and businesses choose, install and maintain the technology they use every
              day.
            </p>
            <Link className="btn" href="/industries">
              Industries we serve <ArrowUpRight size={17} />
            </Link>
          </div>
          <figure>
            <Image
              unoptimized
              src="/brand/bridge.svg"
              width={600}
              height={404}
              priority
              alt="Illustration of Howrah Bridge in Kolkata"
            />
            <figcaption>Howrah Bridge · Kolkata</figcaption>
          </figure>
        </div>
      </Section>
      <Section tone="process">
        <div className="split">
          <div>
            <div className="ey">Our approach</div>
            <h2>How we work with your team</h2>
            <p>
              Our engineers, developers and project managers work with you from the first licensing
              decision through day-to-day support.
            </p>
            <Link href="/services">Explore our services →</Link>
          </div>
          <ol>
            {steps.map(([title, copy], i) => (
              <li className="step" key={title}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>
      <Section tone="principles">
        <div className="pair">
          <div>
            <div className="ey">Our mission</div>
            <h2>Make IT decisions easier to understand.</h2>
            <p>
              We explain costs, compatibility and trade-offs so your team can choose with
              confidence.
            </p>
          </div>
          <div>
            <div className="ey">Our vision</div>
            <h2>Keep essential systems reliable as you grow.</h2>
            <p>
              We plan for changing needs and consider new tools when they solve a specific problem.
            </p>
          </div>
        </div>
        <div className="values">
          {['Plan ahead', 'Take responsibility', 'Stay involved', 'Explore alternatives'].map(
            (v) => (
              <strong key={v}>{v}</strong>
            ),
          )}
        </div>
      </Section>
      <Section tone="locations">
        <h2>Our offices</h2>
        <Offices />
      </Section>
      <Call />
    </>
  );
}
