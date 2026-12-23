'use client';
import { Heading, useWorkspace } from '../../components/workspace';
import { User } from 'lucide-react';
export default function Staff() {
  const { snapshot } = useWorkspace();
  return (
    <>
      <Heading name="Staff access" />
      <div className="card">
        <h2>Team members</h2>
        <p>Two sample personas. Switch roles from the top bar.</p>
        {snapshot.staff.map((x) => (
          <div key={x.id} className="rule">
            <div className="bar">
              <div className="row">
                <span className="ic">
                  <User />
                </span>
                <div>
                  <b>{x.name}</b>
                  <br />
                  <small>{x.role}@example.com</small>
                </div>
              </div>
              <span className="tag green">Active</span>
            </div>
          </div>
        ))}
        <div className="pair">
          <div className="card">
            <h3>Administrator</h3>
            <p>Approve, publish and restore content. Manage sample settings.</p>
          </div>
          <div className="card">
            <h3>Editor</h3>
            <p>Write drafts, preview media and request review.</p>
          </div>
        </div>
      </div>
    </>
  );
}
