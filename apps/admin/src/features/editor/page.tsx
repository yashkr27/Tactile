'use client';
import { useState } from 'react';
import { Heading, useWorkspace, Badge, change } from '../../components/workspace';
import { categories, groups, data, slugify } from '@tactile/client';
import type { ContentRevision } from '@tactile/contracts';
export default function Editor({ id }: { id: string }) {
  const {
      snapshot: { records },
      activeRole,
    } = useWorkspace(),
    r = records.find((x) => x.id === id),
    admin = activeRole === 'administrator';
  const [type, setType] = useState(
    r?.type ??
      (new URLSearchParams(location.search).get('type') === 'service' ? 'service' : 'product'),
  );
  const [item, set] = useState(() =>
      r ? data(r) : { name: '', slug: '', group: 0, summary: '', details: '' },
    ),
    [last, setLast] = useState(r?.currentRevisionId),
    [notice, tell] = useState('');
  if (!r && id !== 'new') return <h1>Record unavailable</h1>;
  const dirty = !r || JSON.stringify(item) !== JSON.stringify(data(r)),
    fixed = type === 'fixed-page',
    url = type === 'service' ? '/services/' : '/products/';
  function save(action: ContentRevision['action']) {
    if (r?.currentRevisionId !== last)
      return tell('A newer revision exists. Reload before saving.');
    if (
      !item.name.trim() ||
      !item.summary.trim() ||
      !item.details.trim() ||
      !item.slug ||
      slugify(item.slug) !== item.slug
    )
      return tell('Enter a name, valid lowercase URL, summary and details.');
    if (
      records.some(
        (x) =>
          x.id !== id &&
          x.type === type &&
          (x.slug === item.slug || (x.liveRevisionId && data(x, true).slug === item.slug)),
      )
    )
      return tell('That URL is already in use.');
    const saved = change(r, item, action, type);
    if (!saved) return tell('Could not save this revision.');
    if (!r) {
      location.assign('/admin/content/' + saved);
      return;
    }
    setLast(id + '-' + (r.revisions.length + 1));
    tell(action === 'published' ? 'Published in this browser.' : 'Demo revision ' + action + '.');
  }
  return (
    <>
      <Heading
        name={(r ? 'Edit ' : 'New ') + (fixed ? 'homepage' : type)}
        action={
          <div className="row">
            {r && !dirty && (
              <a className="btn alt" href={'/admin/preview/' + r.currentRevisionId}>
                Preview
              </a>
            )}
            <button className="btn" onClick={() => save(r ? 'saved' : 'created')}>
              Save draft
            </button>
          </div>
        }
      />
      {notice && (
        <div className="note" role="status">
          {notice}
        </div>
      )}
      <div className="split">
        <div className="card">
          <h2>Content details</h2>
          {!r && (
            <label className="field">
              Type
              <select
                className="box"
                value={type}
                onChange={(e) => {
                  setType(e.target.value as 'product' | 'service');
                  set({ ...item, group: 0 });
                }}
              >
                <option value="product">Product</option>
                <option value="service">Service</option>
              </select>
            </label>
          )}
          {!fixed && (
            <>
              <label className="field">
                Name
                <input
                  className="box"
                  value={item.name}
                  onChange={(e) =>
                    set({
                      ...item,
                      name: e.target.value,
                      slug: r ? item.slug : slugify(e.target.value),
                    })
                  }
                />
              </label>
              <label className="field">
                Page address · {url}
                <input
                  className="box"
                  value={item.slug}
                  onChange={(e) => set({ ...item, slug: e.target.value })}
                />
              </label>
              <label className="field">
                Category
                <select
                  className="box"
                  value={item.group}
                  onChange={(e) => set({ ...item, group: Number(e.target.value) })}
                >
                  {(type === 'product' ? categories : groups).map((x, j) => (
                    <option key={x} value={j}>
                      {x}
                    </option>
                  ))}
                </select>
              </label>
            </>
          )}
          <label className="field">
            {fixed ? 'Headline' : 'Summary'}
            <textarea
              rows={3}
              className="box"
              value={item.summary}
              onChange={(e) => set({ ...item, summary: e.target.value })}
            />
          </label>
          <label className="field">
            {fixed ? 'Introduction' : 'Details · one per line'}
            <textarea
              rows={5}
              className="box"
              value={item.details.replaceAll('|', '\n')}
              onChange={(e) => set({ ...item, details: e.target.value.replaceAll('\n', '|') })}
            />
          </label>
          {dirty && <small>Save to preview this version.</small>}
        </div>
        <div>
          <div className="card">
            <div className="bar">
              <h2>Publication</h2>
              <Badge value={r?.state ?? 'draft'} />
            </div>
            {r && (
              <>
                <p>
                  Revision {r.revisions.length} · {r.updatedBy}
                </p>
                <a href={'/admin/content/' + id + '/history'}>Revision history →</a>
                <div className="stack">
                  {!dirty && r.state === 'draft' && (
                    <button className="btn" onClick={() => save('submitted')}>
                      Submit for review
                    </button>
                  )}
                  {admin && !dirty && (
                    <div className="row">
                      {r.state === 'in-review' && (
                        <button className="btn alt" onClick={() => save('returned')}>
                          Return draft
                        </button>
                      )}
                      {['draft', 'in-review'].includes(r.state) && (
                        <button className="btn" onClick={() => save('approved')}>
                          Approve revision
                        </button>
                      )}
                      {r.state === 'approved' && (
                        <button className="btn" onClick={() => save('published')}>
                          Publish demo
                        </button>
                      )}
                      {!fixed && r.liveRevisionId && (
                        <button
                          className="error"
                          onClick={() => confirm('Withdraw from the demo?') && save('withdrawn')}
                        >
                          Withdraw
                        </button>
                      )}
                    </div>
                  )}
                </div>
                {r.liveRevisionId && (
                  <a href={fixed ? '/' : url + data(r, true).slug}>View live sample ↗</a>
                )}
              </>
            )}
          </div>
          <div className="card">
            <h2>Search appearance</h2>
            <b>{item.name} · Tactile</b>
            <p>{item.summary}</p>
          </div>
        </div>
      </div>
    </>
  );
}
