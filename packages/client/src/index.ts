import type { DemoStateSnapshot, StaffRole } from '@tactile/contracts';

/**
 * Versioned storage keys owned exclusively by the Tactile V1 demo.
 * Reset demo clears ONLY these keys and never clears unrelated browser storage (AGENTS.md).
 */
export const DEMO_CONTENT_STORAGE_KEY = 'tactile.demo.v1';
export const DEMO_PERSONA_SESSION_KEY = 'tactile.demo.persona.v1';

export interface DemoStoreState {
  snapshot: DemoStateSnapshot;
  activeRole: StaffRole | null;
  storageStatus: 'persistent' | 'memory-fallback';
  storageNotice: string | null;
}

export type DemoStoreListener = (state: DemoStoreState) => void;

export interface DemoStore {
  getState(): DemoStoreState;
  subscribe(listener: DemoStoreListener): () => void;
  updateSnapshot(updater: (current: DemoStateSnapshot) => DemoStateSnapshot): void;
  setActiveRole(role: StaffRole | null): void;
  resetDemo(): void;
  attachCrossTabSync(): () => void;
}

function isValidSnapshot(value: unknown): value is DemoStateSnapshot {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const candidate = value as Partial<DemoStateSnapshot>;
  return (
    candidate.schemaVersion === 1 &&
    Array.isArray(candidate.records) &&
    Array.isArray(candidate.taxonomies) &&
    Array.isArray(candidate.assets) &&
    Array.isArray(candidate.staff) &&
    typeof candidate.settings === 'object' &&
    candidate.settings !== null
  );
}

function isValidRole(value: unknown): value is StaffRole {
  return value === 'administrator' || value === 'editor';
}

function cloneSnapshot(snapshot: DemoStateSnapshot): DemoStateSnapshot {
  return structuredClone(snapshot);
}

/**
 * Creates the shared V1 browser-local demo store with:
 * - versioned localStorage persistence (`tactile.demo.v1`),
 * - sessionStorage separation for the active demo persona,
 * - automatic in-memory fallback when browser storage is unavailable or corrupted,
 * - immediate same-tab notifications and cross-tab `storage` event synchronisation,
 * - targeted Reset demo restoring defaults without clearing unrelated browser keys.
 */
export function createDemoStore(defaultSnapshot: DemoStateSnapshot): DemoStore {
  const listeners = new Set<DemoStoreListener>();

  const loadInitialState = (): DemoStoreState => {
    if (typeof window === 'undefined') {
      return {
        snapshot: cloneSnapshot(defaultSnapshot),
        activeRole: null,
        storageStatus: 'memory-fallback',
        storageNotice: null,
      };
    }

    let snapshot = cloneSnapshot(defaultSnapshot);
    let activeRole: StaffRole | null = null;
    let storageStatus: 'persistent' | 'memory-fallback' = 'persistent';
    let storageNotice: string | null = null;

    try {
      const rawContent = window.localStorage.getItem(DEMO_CONTENT_STORAGE_KEY);
      if (rawContent !== null) {
        const parsed: unknown = JSON.parse(rawContent);
        if (isValidSnapshot(parsed)) {
          snapshot = parsed;
        } else {
          storageStatus = 'memory-fallback';
          storageNotice =
            'Saved demo data could not be read and has fallen back to in-memory sample fixtures.';
        }
      } else {
        window.localStorage.setItem(DEMO_CONTENT_STORAGE_KEY, JSON.stringify(snapshot));
      }
    } catch {
      storageStatus = 'memory-fallback';
      storageNotice =
        'Browser storage is unavailable. Changes will remain in memory for this session only.';
    }

    try {
      const rawRole = window.sessionStorage.getItem(DEMO_PERSONA_SESSION_KEY);
      if (rawRole !== null && isValidRole(rawRole)) {
        activeRole = rawRole;
      }
    } catch {
      storageStatus = 'memory-fallback';
      storageNotice ??=
        'Session storage is unavailable. Demo persona state is kept in memory only.';
    }

    return { snapshot, activeRole, storageStatus, storageNotice };
  };

  let state: DemoStoreState = loadInitialState();

  const notify = () => {
    for (const listener of listeners) {
      listener(state);
    }
  };

  return {
    getState() {
      return state;
    },

    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },

    updateSnapshot(updater) {
      const nextSnapshot = updater(cloneSnapshot(state.snapshot));
      let storageStatus = state.storageStatus;
      let storageNotice = state.storageNotice;

      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(DEMO_CONTENT_STORAGE_KEY, JSON.stringify(nextSnapshot));
          storageStatus = 'persistent';
          storageNotice = null;
        } catch {
          storageStatus = 'memory-fallback';
          storageNotice =
            'Browser storage could not save this change. Updates are currently held in memory only.';
        }
      }

      state = {
        ...state,
        snapshot: nextSnapshot,
        storageStatus,
        storageNotice,
      };
      notify();
    },

    setActiveRole(role) {
      if (typeof window !== 'undefined') {
        try {
          if (role === null) {
            window.sessionStorage.removeItem(DEMO_PERSONA_SESSION_KEY);
          } else {
            window.sessionStorage.setItem(DEMO_PERSONA_SESSION_KEY, role);
          }
        } catch {
          state = {
            ...state,
            activeRole: role,
            storageStatus: 'memory-fallback',
            storageNotice:
              'Session storage is unavailable. Demo persona state is kept in memory only.',
          };
          notify();
          return;
        }
      }

      state = {
        ...state,
        activeRole: role,
      };
      notify();
    },

    resetDemo() {
      const freshSnapshot = cloneSnapshot(defaultSnapshot);
      let failed = false;

      if (typeof window !== 'undefined') {
        try {
          window.localStorage.removeItem(DEMO_CONTENT_STORAGE_KEY);
          window.localStorage.setItem(DEMO_CONTENT_STORAGE_KEY, JSON.stringify(freshSnapshot));
        } catch {
          failed = true;
        }
        try {
          window.sessionStorage.removeItem(DEMO_PERSONA_SESSION_KEY);
        } catch {
          failed = true;
        }
      }

      state = {
        snapshot: freshSnapshot,
        activeRole: null,
        storageStatus: failed ? 'memory-fallback' : 'persistent',
        storageNotice: failed ? 'Reset only affected memory. Storage is unavailable.' : null,
      };
      notify();
    },

    attachCrossTabSync() {
      if (typeof window === 'undefined') {
        return () => {};
      }

      const handleStorage = (event: StorageEvent) => {
        if (event.key !== DEMO_CONTENT_STORAGE_KEY) {
          return;
        }

        if (event.newValue === null) {
          try {
            window.sessionStorage.removeItem(DEMO_PERSONA_SESSION_KEY);
          } catch {
            /* Storage may be unavailable. */
          }
          state = {
            ...state,
            snapshot: cloneSnapshot(defaultSnapshot),
            activeRole: null,
          };
          notify();
          return;
        }

        try {
          const parsed: unknown = JSON.parse(event.newValue);
          if (isValidSnapshot(parsed)) {
            state = {
              ...state,
              snapshot: parsed,
              storageStatus: 'persistent',
              storageNotice: null,
            };
            notify();
          }
        } catch {
          state = {
            ...state,
            storageStatus: 'memory-fallback',
            storageNotice:
              'Another tab wrote unreadable demo data. Continuing with in-memory state.',
          };
          notify();
        }
      };

      window.addEventListener('storage', handleStorage);
      return () => {
        window.removeEventListener('storage', handleStorage);
      };
    },
  };
}
export * from './catalogue';
