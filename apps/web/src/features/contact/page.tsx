'use client';
import { useEffect, useState, Suspense } from 'react';
import { Section, useSite } from '../../components/site';
import { liveItems, sectorKeys, sectors } from '@tactile/client';
import { Mail, Copy } from 'lucide-react';
import { email, DirectLinks, Offices } from '../../components/company';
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
    [manual, setManual] = useState('');
  useEffect(() => {
    const q = new URLSearchParams(query);
    setKind(['quote', 'service'].includes(q.get('type') || '') ? q.get('type')! : 'general');
    setProduct(liveItems(s, 'product').find((x) => x.slug === q.get('product'))?.name || '');
    setService(liveItems(s, 'service').find((x) => x.slug === q.get('service'))?.name || '');
    setSector(sectors[sectorKeys.indexOf(q.get('sector') || '')] || '');
    setStatus('');
    setManual('');
  }, [s, query]);

  async function compose(form: HTMLFormElement, copy: boolean) {
    const fields = new FormData(form);
    const subject =
      kind === 'quote'
        ? 'Product quote'
        : kind === 'service'
          ? 'Service enquiry'
          : 'General enquiry';
    const lines = [
      subject,
      sector,
      kind === 'quote' && product.trim(),
      kind === 'service' && service,
    ].filter(Boolean);
    for (const [key, value] of fields) {
      const text = String(value).trim();
      if (text) lines.push(key === 'Message' ? '\r\n' + text : key + ': ' + text);
    }
    const body = lines.join('\r\n');
    const url =
      'mailto:' +
      email +
      '?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(body);
    setManual('');
    if (copy) {
      try {
        await navigator.clipboard.writeText(body);
        setStatus('Enquiry copied. Paste it into an email to ' + email + '.');
        return;
      } catch {
        setManual(body);
        setStatus('Select the text below and copy it into an email to ' + email + '.');
        return;
      }
    }
    if (url.length > 1900) {
      setManual(body);
      setStatus(
        'This draft is too long for an email link. Copy it into an email to ' + email + '.',
      );
      return;
    }
    setStatus('Review and send the draft in your email app. If it did not open, use Copy enquiry.');
    window.location.href = url;
  }
  return (
    <Section tone="contact">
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
          <DirectLinks />
          <Offices />
        </div>
        <form
          method="post"
          className="card"
          onChange={() => {
            setStatus('');
            setManual('');
          }}
          onSubmit={(e) => {
            e.preventDefault();
            const button = (e.nativeEvent as SubmitEvent).submitter;
            void compose(e.currentTarget, button?.getAttribute('value') === 'copy');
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
                  name="Number of users"
                  min="1"
                  placeholder="Not sure"
                  disabled={kind !== 'quote'}
                />
              </label>
              <label className="field">
                Target date
                <input className="box" name="Target date" type="date" disabled={kind !== 'quote'} />
              </label>
            </div>
          </div>
          {kind === 'service' && (
            <label className="field">
              Service
              <select className="box" value={service} onChange={(e) => setService(e.target.value)}>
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
                  autoComplete={['name', 'email', 'organization', 'tel'][j]}
                  type={j === 3 ? 'tel' : j === 1 ? 'email' : 'text'}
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
              name="Message"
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
          <p className="small">
            Review and send your enquiry in your email app, or copy it to use in webmail.{' '}
            <a href="/privacy" target="_blank" rel="noreferrer">
              Privacy notice ↗
            </a>
          </p>
          <div className="row">
            <button type="submit" className="btn">
              <Mail size={18} />
              Open email app
            </button>
            <button type="submit" value="copy" className="btn alt">
              <Copy size={17} />
              Copy enquiry
            </button>
          </div>
          <div role="status">{status && <p className="note">{status}</p>}</div>
          {manual && (
            <textarea
              className="box"
              aria-label="Enquiry to copy"
              rows={6}
              readOnly
              value={manual}
              onFocus={(e) => e.target.select()}
            />
          )}
        </form>
      </div>
    </Section>
  );
}
