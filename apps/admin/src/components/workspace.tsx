'use client';
import { useSyncExternalStore } from 'react';
import {
  store,
  subscribe,
  serverState,
  browserState,
  data,
  revision,
  type Item,
} from '@tactile/client';
import type { ContentRecord, ContentRevision, WorkflowState } from '@tactile/contracts';
import { ChevronRight } from 'lucide-react';
export const useWorkspace = () => useSyncExternalStore(subscribe, browserState, serverState);
export const title = (s: string) =>
  s.replace('in-review', 'In review').replace(/^./, (c) => c.toUpperCase());
export function change(
  r: ContentRecord | undefined,
  item: Item,
  action: ContentRevision['action'],
  type: ContentRecord['type'] = 'product',
) {
  const db = store(),
    { activeRole, snapshot } = db.getState();
  if (
    !activeRole ||
    (activeRole === 'editor' && !['submitted', 'saved', 'created'].includes(action))
  )
    return;
  if (r && snapshot.records.find((x) => x.id === r.id)?.currentRevisionId !== r.currentRevisionId)
    return;
  const state: WorkflowState =
    action === 'submitted'
      ? 'in-review'
      : action === 'approved'
        ? 'approved'
        : action === 'published'
          ? 'published'
          : action === 'withdrawn'
            ? 'withdrawn'
            : 'draft';
  if (state === 'published' && r?.state !== 'approved') return;
  const next = revision(r?.id ?? crypto.randomUUID(), item, title(activeRole), state, action, r);
  if (!r) next.type = type;
  db.updateSnapshot((s) => ({
    ...s,
    records: [next, ...s.records.filter((x) => x.id !== next.id)],
  }));
  return next.id;
}
export function Heading({ name, action }: { name: string; action?: React.ReactNode }) {
  return (
    <div className="bar heading">
      <h1>{name}</h1>
      {action}
    </div>
  );
}
export function Badge({ value }: { value: string }) {
  return (
    <span
      className={'tag ' + (value === 'published' ? 'green' : value === 'in-review' ? 'gold' : '')}
    >
      {title(value)}
    </span>
  );
}
export function Rows({ items }: { items: ContentRecord[] }) {
  return (
    <>
      {items.map((r) => (
        <div className="entry" key={r.id}>
          <a href={'/admin/content/' + r.id}>{data(r).name}</a>
          <small>{r.updatedBy}</small>
          <Badge value={r.state} />
          <a aria-label={'Edit ' + r.title} href={'/admin/content/' + r.id}>
            <ChevronRight size={18} />
          </a>
        </div>
      ))}
      {!items.length && <p>No records here.</p>}
    </>
  );
}
