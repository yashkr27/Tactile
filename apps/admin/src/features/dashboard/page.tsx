'use client';
import { useWorkspace, Heading, Rows } from '../../components/workspace';
import { Clock3, FilePen, CheckCircle, ArrowUpRight } from 'lucide-react';
export default function Dashboard() {
  const {
      snapshot: { records },
    } = useWorkspace(),
    queue = records.filter((r) => r.state === 'in-review');
  return (
    <>
      <Heading
        name="Dashboard"
        action={
          <a className="btn" href="/admin/content/new">
            New content ＋
          </a>
        }
      />
      <div className="tiles">
        {['draft', 'in-review', 'published'].map((state, i) => {
          const Icon = [FilePen, Clock3, CheckCircle][i]!;
          return (
            <a className="card" key={state} href={'/admin/content?state=' + state}>
              <div className="bar">
                <small>{['Drafts', 'In review', 'Published'][i]}</small>
                <span className="ic">
                  <Icon />
                </span>
              </div>
              <div className="metric">{records.filter((r) => r.state === state).length}</div>
            </a>
          );
        })}
      </div>
      <div className="split">
        <div>
          <div className="card">
            <div className="bar">
              <h2>Review queue</h2>
              <a href="/admin/content?state=in-review">View all →</a>
            </div>
            {queue.length ? <Rows items={queue.slice(0, 4)} /> : <p>No drafts awaiting review.</p>}
          </div>
          <div className="card">
            <h2>Recent changes</h2>
            <Rows
              items={[...records]
                .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
                .slice(0, 5)}
            />
          </div>
        </div>
        <div>
          <div className="card">
            <h2>Quick actions</h2>
            {['New product', 'New service', 'Upload media'].map((x, i) => (
              <a
                className="rule"
                key={x}
                href={['/admin/content/new', '/admin/content/new?type=service', '/admin/media'][i]}
              >
                <span className="bar">
                  {x}
                  <ArrowUpRight size={16} />
                </span>
              </a>
            ))}
          </div>
          <div className="card">
            <div className="ey">Review tip</div>
            <p>Preview the draft at phone width before approving.</p>
          </div>
        </div>
      </div>
    </>
  );
}
