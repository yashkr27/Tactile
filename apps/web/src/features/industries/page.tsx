import { sectors, sectorKeys } from '@tactile/client';
import { Section, Intro } from '../../components/site';
import Link from 'next/link';
export default function Industries() {
  return (
    <>
      <Intro
        label="Industries"
        title="Technology for your sector"
        description="Explore requirements common to your organisation."
      />
      <Section>
        <div className="row">
          {sectors.map((x, j) => (
            <a className="selectbtn" href={'#' + sectorKeys[j]} key={x}>
              {x}
            </a>
          ))}
        </div>
        <div className="pair">
          {sectors.map((x, j) => (
            <div className="card" id={sectorKeys[j]} key={x}>
              <div className="ey">0{j + 1}</div>
              <h2>{x}</h2>
              <p>
                {
                  [
                    'Equip students and researchers with design, data and simulation tools.',
                    'Integrate new software into existing departmental systems.',
                    'Connect sites and maintain critical networks.',
                    'Support teams with secure devices and reliable applications.',
                  ][j]
                }
              </p>
              <div className="row">
                <Link
                  href={
                    '/services#' +
                    [
                      'software-and-research',
                      'infrastructure-and-security',
                      'support-and-continuity',
                      'digital-development',
                    ][j]
                  }
                >
                  Explore services →
                </Link>
                <Link href={'/contact?sector=' + sectorKeys[j]}>Discuss your needs →</Link>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
