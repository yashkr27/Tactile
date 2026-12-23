'use client';
import { Heading, useWorkspace, Badge, change } from '../../components/workspace';
import { type Item } from '@tactile/client';
export default function History({ id }: { id: string }) {
  const { snapshot, activeRole } = useWorkspace(),
    r = snapshot.records.find((x) => x.id === id);
  if (!r) return <h1>History unavailable</h1>;
  return (
    <>
      <Heading
        name="Revision history"
        action={
          <a href={'/admin/content/' + id} className="btn alt">
            Back to editor
          </a>
        }
      />
      <h2>{r.title}</h2>
      <div className="card">
        {[...r.revisions].reverse().map((v) => (
          <div className="rule" key={v.id}>
            <div className="bar">
              <b>
                Revision {v.sequence} · {v.authorName}
              </b>
              <Badge value={v.state} />
            </div>
            <small>
              {v.createdAt.slice(0, 10)} · {v.action}
            </small>
            <p>{(v.payload as Item).summary}</p>
            <div className="row">
              <a href={'/admin/preview/' + v.id}>Preview</a>
              {activeRole === 'administrator' && v.id !== r.currentRevisionId && (
                <button
                  className="selectbtn"
                  onClick={() => {
                    if (confirm('Create a draft from revision ' + v.sequence + '?')) {
                      change(r, v.payload as Item, 'restored');
                      location.assign('/admin/content/' + id);
                    }
                  }}
                >
                  Restore draft
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
