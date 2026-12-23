import { Section, Intro, Call } from '../../components/site';
import Link from 'next/link';
export default function About() {
  return (
    <>
      <Intro
        title="Tactile Software & Solutions Pvt. Ltd."
        label="About Tactile"
        description="Serving institutions and businesses across India since 2017."
      />
      <Section>
        <div className="split">
          <div>
            <h2>Our approach</h2>
            <p>
              With a strong presence in Eastern India, we help clients select technology, connect it
              to existing systems and maintain it after deployment.
            </p>
            <h3>Our mission</h3>
            <p>
              Understand each client’s goals, recommend practical tools and provide dependable
              support.
            </p>
            <h3>Our vision</h3>
            <p>
              Help organisations adopt technology that keeps their operations reliable and secure as
              they grow.
            </p>
          </div>
          <div className="card">
            {['Selection', 'Procurement', 'Integration', 'Ongoing support'].map((x, i) => (
              <div className="rule" key={x}>
                0{i + 1}&ensp;{x}
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section tone="tint">
        <h2>Our values</h2>
        <div className="pair">
          {['Desire', 'Responsibility', 'Relations', 'Creativity'].map((x, i) => (
            <div className="card" key={x}>
              <h3>{x}</h3>
              <p>
                {
                  [
                    'Plan for changing needs.',
                    'Own the quality of implementation.',
                    'Explain choices clearly and stay involved.',
                    'Explore different ways to solve a problem.',
                  ][i]
                }
              </p>
            </div>
          ))}
        </div>
        <Link href="/industries">Industries we serve →</Link>
      </Section>
      <Call />
    </>
  );
}
