'use client';
import { useEffect, useState, type ReactNode } from 'react';
import { store } from '@tactile/client';
import { useWorkspace, title } from '../components/workspace';
import {
  LayoutDashboard,
  Files,
  Images,
  Users,
  Settings,
  ExternalLink,
  LogOut,
  Menu,
  RotateCcw,
} from 'lucide-react';
export function AdminSurfaceShell({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(''),
    [open, setOpen] = useState(false),
    { activeRole, storageNotice } = useWorkspace();
  useEffect(() => {
    setPath(location.pathname);
    return store().attachCrossTabSync();
  }, []);
  useEffect(() => {
    if (path && path !== '/admin' && !activeRole) location.replace('/admin');
  }, [path, activeRole]);
  const admin = activeRole === 'administrator';
  if (!path) return <div className="wrap compact">Opening demo…</div>;
  if (path === '/admin') return <>{children}</>;
  if (!activeRole) return null;
  return (
    <div className="admin">
      <aside className={open ? 'open' : ''}>
        <a href="/" aria-label="View website">
          <span className="logo" role="img" aria-label="Tactile" />
        </a>
        <div className="ey">Workspace</div>
        {['Dashboard', 'Content', 'Media', 'Staff', 'Settings']
          .slice(0, admin ? 5 : 3)
          .map((x, j) => {
            const Icon = [LayoutDashboard, Files, Images, Users, Settings][j]!,
              url = '/admin/' + x.toLowerCase();
            return (
              <a key={x} href={url} className={path.startsWith(url) ? 'active' : ''}>
                <Icon size={20} />
                {x}
              </a>
            );
          })}
        <div className="stack">
          <a href="/">
            <ExternalLink size={18} /> View website
          </a>
          <button
            onClick={() => {
              store().setActiveRole(null);
              location.assign('/admin');
            }}
          >
            <LogOut size={18} /> Sign out
          </button>
          <button
            onClick={() => {
              if (
                confirm('Reset the Tactile demo in this browser? Sample changes will be removed.')
              ) {
                store().resetDemo();
                location.assign('/admin');
              }
            }}
          >
            <RotateCcw size={18} /> Reset demo
          </button>
        </div>
      </aside>
      <div className="shellmain">
        <div className="top">
          <div className="bar wrap">
            <div className="row">
              <button
                aria-label="Navigation"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
                className="mobile"
              >
                <Menu />
              </button>
              <span className="tag gold">Demo • Sample data</span>
            </div>
            <a href="/admin" className="tag" title="Switch demo persona">
              {title(activeRole)}
            </a>
          </div>
        </div>
        <main className="wrap">
          {storageNotice && <p className="demo-alert">{storageNotice}</p>}
          {!admin && ['/admin/staff', '/admin/settings'].includes(path) ? (
            <h1>Administrator access required</h1>
          ) : (
            children
          )}
        </main>
      </div>
    </div>
  );
}
