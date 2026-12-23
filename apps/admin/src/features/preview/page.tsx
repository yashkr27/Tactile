'use client';
import { Heading, useWorkspace } from '../../components/workspace';
import { useState } from 'react';
import type { Item } from '@tactile/client';
export default function Preview({ id }: { id: string }) {
  const { snapshot } = useWorkspace(),
    [width, set] = useState(1200),
    rev = snapshot.records.flatMap((x) => x.revisions).find((x) => x.id === id);
  if (!rev) return <h1>Preview unavailable</h1>;
  const x = rev.payload as Item;
  return (
    <>
      <Heading
        name="Private preview"
        action={
          <a className="btn alt" href={'/admin/content/' + rev.recordId}>
            Back to editor
          </a>
        }
      />
      <div className="bar">
        <span className="tag">
          Revision {rev.sequence} · {rev.authorName}
        </span>
        <div className="row">
          {[360, 768, 1200].map((n, i) => (
            <button
              key={n}
              className={'selectbtn ' + (n === width ? 'active' : '')}
              onClick={() => set(n)}
            >
              {['Phone', 'Tablet', 'Desktop'][i]}
            </button>
          ))}
        </div>
      </div>
      <div style={{ maxWidth: width, margin: '24px auto' }} className="card">
        <span className="logo" role="img" aria-label="Tactile" />
        <section className="tint">
          <div className="wrap">
            <div className="ey">{x.name}</div>
            <h2>{x.summary}</h2>
            {x.details.split('|').map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
