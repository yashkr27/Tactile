'use client';
import { useEffect, useState, Suspense } from 'react';
import { Section, useSite } from '../../components/site';
import { liveItems, sectorKeys, sectors } from '@tactile/client';
import { Offices } from '../../components/offices';
import { Mail, Phone, ArrowUpRight } from 'lucide-react';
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
    [manual, setManual] = useState(''),
    [status, setStatus] = useState('');
  useEffect(() => {
    setStatus('');
    setManual('');
    const q = new URLSearchParams(query);
    setKind(
      ['quote', 'service', 'reference'].includes(q.get('type') || '') ? q.get('type')! : 'general',
    );
    setProduct(liveItems(s, 'product').find((x) => x.slug === q.get('product'))?.name || '');
    setService(liveItems(s, 'service').find((x) => x.slug === q.get('service'))?.name || '');
    setSector(sectors[sectorKeys.indexOf(q.get('sector') || '')] || '');
  }, [s, query]);
  return (
    <Section tone="tint contact">
      <div className="split">
        <div>
          <div className="ey">Contact</div>
          <h1>
            {kind === 'reference'
              ? 'Request a reference'
              : kind === 'quote'
                ? 'Request a quote'
                : kind === 'service'
                  ? 'Discuss a service'
                  : 'Talk to our team'}
          </h1>
          <p>Tell us about your team and the tools you need.</p>
          <div className="rule">
            <Mail size={20} />
            &ensp;<a href={'mailto:' + s.settings.email}>{s.settings.email}</a>
          </div>
          {s.settings.phones.map((n) => (
            <div key={n} className="rule">
              <Phone size={20} />
              &ensp;<a href={'tel:' + n.replace(/[^0-9+]/g, '')}>{n}</a>
            </div>
          ))}
          <Offices />
        </div>
        <form
          className="card"
          onChange={() => {
            setManual('');
            setStatus('');
          }}
          onSubmit={async (e) => {
            e.preventDefault();
            const values = new FormData(e.currentTarget);
            const topic =
              kind === 'reference'
                ? 'Client reference request'
                : kind === 'quote'
                  ? 'Product quote'
                  : kind === 'service'
                    ? 'Service enquiry'
                    : 'General enquiry';
            const body = [
              topic,
              sector,
              ...Array.from(values.entries())
                .filter(([, v]) => String(v).trim())
                .map(([label, v]) => label + ': ' + String(v).trim()),
            ]
              .filter(Boolean)
              .join('\r\n');
            const href =
              'mailto:' +
              s.settings.email +
              '?subject=' +
              encodeURIComponent(topic) +
              '&body=' +
              encodeURIComponent(body);
            const copy = (e.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'copy';
            if (copy) {
              try {
                await navigator.clipboard.writeText(body);
                setManual('');
                setStatus('Enquiry copied. Paste it into an email to ' + s.settings.email + '.');
              } catch {
                setManual(body);
                setStatus('Select and copy your enquiry below.');
              }
            } else if (href.length > 1900) {
              setManual(body);
              setStatus(
                'This draft is long. Copy it into an email to ' +
                  s.settings.email +
                  ' to keep the full message.',
              );
            } else {
              setStatus(
                'Send the draft from your email app. If it did not open, copy your enquiry and email ' +
                  s.settings.email +
                  '.',
              );
              window.location.href = href;
            }
          }}
        >
          <h2>Write your enquiry</h2>
          <p>Review and send your message in your email app, or copy it to use in webmail.</p>
          <label className="field">
            Enquiry type
            <select className="box" value={kind} onChange={(e) => setKind(e.target.value)}>
              <option value="reference">Client reference request</option>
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
                name="Product"
                maxLength={150}
                disabled={kind !== 'quote'}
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
                  name="Users"
                  min="1"
                  placeholder="Not sure"
                  disabled={kind !== 'quote'}
                />
              </label>
              <label className="field">
                Target date
                <input className="box" type="date" name="Target date" disabled={kind !== 'quote'} />
              </label>
            </div>
          </div>
          {kind === 'service' && (
            <label className="field">
              Service
              <select
                className="box"
                name="Service"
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
                  name={x.split(' ·')[0]}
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
              name="Message"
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
              Privacy notice <ArrowUpRight aria-hidden size={16} />
            </a>
          </p>
          <div className="row">
            <button type="submit" className="btn">
              Open email app <ArrowUpRight aria-hidden size={16} />
            </button>
            <button className="btn alt" type="submit" value="copy">
              Copy enquiry
            </button>
          </div>
          <p role="status">{status}</p>
          {manual && (
            <textarea
              aria-label="Enquiry to copy"
              className="box"
              readOnly
              rows={6}
              value={manual}
              onFocus={(e) => e.target.select()}
            />
          )}
        </form>
      </div>
    </Section>
  );
}
