'use client';
import { store } from '@tactile/client';
import { ShieldCheck, FilePen, ArrowRight } from 'lucide-react';
export default function Login() {
  return (
    <section className="tint login">
      <div className="wrap slim card">
        <div className="bar">
          <span className="logo" role="img" aria-label="Tactile" />
          <span className="tag gold">Demo • Sample data</span>
        </div>
        <div className="compact">
          <h1>Staff sign-in</h1>
          <p>Choose a sample role to explore the workspace. No password required.</p>
          {(['administrator', 'editor'] as const).map((role, j) => (
            <button
              className="rule"
              key={role}
              onClick={() => {
                store().setActiveRole(role);
                location.assign('/admin/dashboard');
              }}
            >
              <span className="bar">
                <span className="row">
                  <span className="ic">{j ? <FilePen /> : <ShieldCheck />}</span>
                  <b>{j ? 'Editor' : 'Administrator'}</b>
                </span>
                <ArrowRight />
              </span>
              <small>
                {j
                  ? 'Write drafts and request review.'
                  : 'Review changes, publish and manage settings.'}
              </small>
            </button>
          ))}
        </div>
        <a href="/">← Public website</a>
      </div>
    </section>
  );
}
