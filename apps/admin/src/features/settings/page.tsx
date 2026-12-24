'use client';
import { Heading, useWorkspace } from '../../components/workspace';
import { store } from '@tactile/client';
import { useState } from 'react';
export default function Settings() {
  const { snapshot } = useWorkspace(),
    [saved, set] = useState(false);
  return (
    <>
      <Heading name="Site settings" />
      <div className="split">
        <form
          className="card"
          onChange={() => set(false)}
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            store().updateSnapshot((s) => ({
              ...s,
              settings: {
                ...s.settings,
                email: String(f.get('email')),
                phones: [String(f.get('phone0')), String(f.get('phone1'))],
              },
            }));
            set(true);
          }}
        >
          <h2>Contact details</h2>
          <p>Use sample business details only.</p>
          <label className="field">
            General enquiries
            <input
              className="box"
              required
              type="email"
              name="email"
              defaultValue={snapshot.settings.email}
            />
          </label>
          {snapshot.settings.phones.map((n, j) => (
            <label key={j} className="field">
              Phone {j + 1}
              <input required className="box" name={'phone' + j} defaultValue={n} />
            </label>
          ))}
          <button className="btn">Update demo</button>
          {saved && <p role="status">Updated in this browser.</p>}
        </form>
        <div>
          <div className="card">
            <h2>Redirects</h2>
            {snapshot.settings.redirects.map((x) => (
              <p key={x.from}>
                {x.from} → {x.to}
              </p>
            ))}
          </div>
          <div className="card">
            <h2>Recovery</h2>
            <p>Use Reset demo to return to the original sample data.</p>
          </div>
        </div>
      </div>
    </>
  );
}
