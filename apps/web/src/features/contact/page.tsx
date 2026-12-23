'use client';
import { useEffect, useState, Suspense } from 'react';
import { Section, useSite } from '../../components/site';
import { liveItems, sectorKeys, sectors } from '@tactile/client';
import { Mail, Phone } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
export default function Contact() {
  return (
    <Suspense fallback={<p>Opening contact form…</p>}>
      <ContactForm />
    </Suspense>
  );
}
function ContactForm() {
  const params = useSearchParams();
  const query = params.toString();

  const s = useSite(),
    [kind, setKind] = useState('general'),
    [product, setProduct] = useState(''),
    [service, setService] = useState(''),
    [sector, setSector] = useState(''),
    [status, setStatus] = useState(''),
    [fail, setFail] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(query);
    setKind(['quote', 'service'].includes(q.get('type') || '') ? q.get('type')! : 'general');
    setProduct(liveItems(s, 'product').find((x) => x.slug === q.get('product'))?.name || '');
    setService(liveItems(s, 'service').find((x) => x.slug === q.get('service'))?.name || '');
    setSector(sectors[sectorKeys.indexOf(q.get('sector') || '')] || '');
  }, [s, query]);
  return (
    <Section tone="tint">
      <div className="split">
        <div>
          <div className="ey">Contact</div>
          <h1>
            {kind === 'quote'
              ? 'Request a quote'
              : kind === 'service'
                ? 'Discuss a service'
                : 'Talk to our team'}
          </h1>
          <p>Tell us about your team and the tools you need.</p>
          <div className="rule">
            <Mail size={20} />
            &ensp;{s.settings.email}
          </div>
          {s.settings.phones.map((n) => (
            <div key={n} className="rule">
              <Phone size={20} />
              &ensp;{n}
            </div>
          ))}
          <p className="tag gold">Demo • Use fictional details</p>
        </div>
        {status === 'success' ? (
          <div className="card" role="status">
            <h2>Sample receipt</h2>
            <p>DEMO-001 · Nothing was sent.</p>
            <button className="btn" onClick={() => setStatus('')}>
              New enquiry
            </button>
          </div>
        ) : (
          <form
            className="card"
            onSubmit={(e) => {
              e.preventDefault();
              setStatus('sending');
              setTimeout(() => setStatus(fail ? 'failed' : 'success'), 700);
            }}
          >
            <label className="field">
              Enquiry type
              <select className="box" value={kind} onChange={(e) => setKind(e.target.value)}>
                <option value="general">General question</option>
                <option value="quote">Product quote</option>
                <option value="service">Service enquiry</option>
              </select>
            </label>
            {sector && <p>{sector}</p>}
            <div hidden={kind !== 'quote'}>
              <label className="field">
                Product
                <input
                  className="box"
                  list="items"
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                />
              </label>
              <datalist id="items">
                {liveItems(s, 'product').map((x) => (
                  <option key={x.slug}>{x.name}</option>
                ))}
              </datalist>
              <div className="pair">
                <label className="field">
                  Number of users
                  <input
                    className="box"
                    type="number"
                    min="1"
                    placeholder="Not sure"
                    disabled={kind !== 'quote'}
                  />
                </label>
                <label className="field">
                  Target date
                  <input className="box" type="date" />
                </label>
              </div>
            </div>
            {kind === 'service' && (
              <label className="field">
                Service
                <select
                  className="box"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  <option value="">Help me choose</option>
                  {liveItems(s, 'service').map((x) => (
                    <option key={x.slug}>{x.name}</option>
                  ))}
                </select>
              </label>
            )}
            <div className="pair">
              {['Name', 'Email', 'Organisation · optional', 'Phone · optional'].map((x, j) => (
                <label className="field" key={x}>
                  {x}
                  <input
                    className="box"
                    type={j === 1 ? 'email' : 'text'}
                    required={j < 2}
                    maxLength={[100, 254, 150, 30][j]}
                    pattern={j === 0 ? '.*\\S.*' : undefined}
                  />
                </label>
              ))}
            </div>
            <label className="field">
              Message
              <textarea
                className="box"
                rows={4}
                required
                maxLength={4000}
                onChange={(e) =>
                  e.target.setCustomValidity(
                    e.target.value.trim() ? '' : 'Please describe your requirement.',
                  )
                }
              />
            </label>
            <p>
              <a href="/privacy" target="_blank" rel="noreferrer">
                Privacy notice ↗
              </a>
            </p>
            <label className="small">
              <input type="checkbox" checked={fail} onChange={(e) => setFail(e.target.checked)} />{' '}
              Simulate delivery failure
            </label>
            {status === 'failed' && (
              <p role="alert" className="error">
                Simulated failure. Clear the checkbox and retry.
              </p>
            )}
            <div className="stack">
              <button className="btn" disabled={status === 'sending'}>
                {status === 'sending' ? 'Simulating…' : 'Preview submission →'}
              </button>
            </div>
          </form>
        )}
      </div>
    </Section>
  );
}
