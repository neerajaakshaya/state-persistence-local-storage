export type StorageKind = 'local' | 'session';

export interface StorageEntry {
  key: string;
  value: string;
  storage: 'localStorage' | 'sessionStorage';
}

const memoryFallback: Record<StorageKind, Record<string, string>> = {
  local: {},
  session: {},
};

let usingFallback = false;

function getNativeStorage(kind: StorageKind): Storage | null {
  try {
    const s = kind === 'session' ? window.sessionStorage : window.localStorage;
    const probeKey = '__persistly_probe__';
    s.setItem(probeKey, '1');
    s.removeItem(probeKey);
    return s;
  } catch {
    usingFallback = true;
    return null;
  }
}

export const StorageBridge = {
  isUsingFallback(): boolean {
    getNativeStorage('local');
    return usingFallback;
  },

  getItem(kind: StorageKind, key: string): string | null {
    const s = getNativeStorage(kind);
    if (s) {
      try {
        return s.getItem(key);
      } catch {
        return null;
      }
    }
    return Object.prototype.hasOwnProperty.call(memoryFallback[kind], key)
      ? memoryFallback[kind][key]
      : null;
  },

  setItem(kind: StorageKind, key: string, value: string): { ok: boolean; error?: string } {
    const s = getNativeStorage(kind);
    if (s) {
      try {
        s.setItem(key, String(value));
        return { ok: true };
      } catch (e) {
        return {
          ok: false,
          error: e instanceof Error ? e.message : 'Storage write failed',
        };
      }
    }
    memoryFallback[kind][key] = String(value);
    return { ok: true };
  },

  removeItem(kind: StorageKind, key: string): boolean {
    const s = getNativeStorage(kind);
    if (s) {
      try {
        s.removeItem(key);
        return true;
      } catch {
        return false;
      }
    }
    delete memoryFallback[kind][key];
    return true;
  },

  clear(kind: StorageKind): boolean {
    const s = getNativeStorage(kind);
    if (s) {
      try {
        s.clear();
        return true;
      } catch {
        return false;
      }
    }
    memoryFallback[kind] = {};
    return true;
  },

  entries(kind: StorageKind): StorageEntry[] {
    const list: StorageEntry[] = [];
    const storageLabel = kind === 'session' ? 'sessionStorage' : 'localStorage';
    const s = getNativeStorage(kind);
    if (s) {
      try {
        for (let i = 0; i < s.length; i++) {
          const k = s.key(i);
          if (k !== null) {
            list.push({
              key: k,
              value: s.getItem(k) || '',
              storage: storageLabel,
            });
          }
        }
        return list;
      } catch {
        // Fall through to memory fallback
      }
    }
    const obj = memoryFallback[kind];
    Object.keys(obj).forEach((k) => {
      list.push({
        key: k,
        value: obj[k],
        storage: storageLabel,
      });
    });
    return list;
  },
};

export function safeParseJSON<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(2)} KB`;
}

export function calculateUtf16Bytes(key: string, value: string): number {
  return (key.length + value.length) * 2;
}

export function seedInitialDemoKeys(): void {
  if (StorageBridge.entries('local').length === 0) {
    StorageBridge.setItem('local', 'persistly.theme', 'dark-navy');
  }
  if (StorageBridge.entries('session').length === 0) {
    StorageBridge.setItem(
      'session',
      'persistly.session.tabId',
      `tab-${Math.random().toString(36).slice(2, 7)}`
    );
  }
}
