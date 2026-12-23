'use client';
import { useWorkspace, Heading, Rows, title } from '../../components/workspace';
import { useState } from 'react';
export default function Content() {
  const {
      snapshot: { records },
    } = useWorkspace(),
    [q, setQ] = useState(''),
    [state, setState] = useState(() => new URLSearchParams(location.search).get('state') || ''),
    [type, setType] = useState('');
  const rows = records.filter(
    (r) =>
      (!type || type === r.type) &&
      (!state || r.state === state) &&
      r.title.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <Heading
        name="Content"
        action={
          <a href="/admin/content/new" className="btn">
            New content ＋
          </a>
        }
      />
      <div className="card">
        <input
          className="box"
          aria-label="Search content"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by title"
        />
        <div className="pair">
          <select
            aria-label="Type"
            className="box"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">All types</option>
            {['product', 'service', 'fixed-page'].map((x) => (
              <option value={x} key={x}>
                {title(x)}
              </option>
            ))}
          </select>
          <select
            className="box"
            aria-label="Status"
            value={state}
            onChange={(e) => setState(e.target.value)}
          >
            <option value="">All statuses</option>
            {['published', 'draft', 'in-review', 'approved', 'withdrawn'].map((x) => (
              <option key={x} value={x}>
                {title(x)}
              </option>
            ))}
          </select>
        </div>
        <small>{rows.length} results</small>
        <Rows items={rows} />
      </div>
    </>
  );
}
