import { useState } from 'react';
import {
  StorageBridge,
  StorageEntry,
  calculateUtf16Bytes,
  formatBytes,
} from '../utils/storageBridge';

interface InspectorSectionProps {
  localEntries: StorageEntry[];
  sessionEntries: StorageEntry[];
  onStorageChange: () => void;
}

export function InspectorSection({
  localEntries,
  sessionEntries,
  onStorageChange,
}: InspectorSectionProps) {
  const [filterType, setFilterType] = useState<'all' | 'localStorage' | 'sessionStorage'>('all');

  const localBytes = localEntries.reduce(
    (acc, item) => acc + calculateUtf16Bytes(item.key, item.value),
    0
  );
  const sessionBytes = sessionEntries.reduce(
    (acc, item) => acc + calculateUtf16Bytes(item.key, item.value),
    0
  );
  const totalBytes = localBytes + sessionBytes;
  const localPct = totalBytes === 0 ? 50 : Math.round((localBytes / totalBytes) * 100);
  const sessionPct = totalBytes === 0 ? 50 : 100 - localPct;

  const combinedEntries: StorageEntry[] = [
    ...(filterType === 'all' || filterType === 'localStorage' ? localEntries : []),
    ...(filterType === 'all' || filterType === 'sessionStorage' ? sessionEntries : []),
  ];

  const handleDeleteEntry = (item: StorageEntry) => {
    const kind = item.storage === 'localStorage' ? 'local' : 'session';
    StorageBridge.removeItem(kind, item.key);
    onStorageChange();
  };

  const handleClearAll = () => {
    StorageBridge.clear('local');
    StorageBridge.clear('session');
    onStorageChange();
  };

  return (
    <section
      id="inspector"
      className="py-16 border-b border-dark-outline-variant/40 bg-dark-surface-container-lowest/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
              Storage Inspector
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant">
              Live audit of every key currently persisted across{' '}
              <code className="font-mono text-dark-primary">localStorage</code> and{' '}
              <code className="font-mono text-dark-secondary">sessionStorage</code>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              id="inspector-filter"
              aria-label="Filter inspector by storage type"
              value={filterType}
              onChange={(e) =>
                setFilterType(e.target.value as 'all' | 'localStorage' | 'sessionStorage')
              }
              className="rounded-md bg-dark-surface-container border border-dark-outline-variant px-3.5 py-2 font-body text-label-lg text-dark-on-surface focus:border-dark-secondary focus-visible:ring-2 focus-visible:ring-dark-secondary focus:outline-none"
            >
              <option value="all">All Storage Types</option>
              <option value="localStorage">localStorage Only</option>
              <option value="sessionStorage">sessionStorage Only</option>
            </select>
            <button
              id="inspector-clear-all"
              type="button"
              onClick={handleClearAll}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-dark-error-container text-dark-on-error-container font-body text-label-lg hover:opacity-90 transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                delete_forever
              </span>
              <span>Clear All</span>
            </button>
          </div>
        </div>

        <div className="rounded-lg bg-dark-surface-container/90 border border-dark-outline-variant p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-dark-secondary text-[22px]" aria-hidden="true">
                monitoring
              </span>
              <div>
                <h3 className="font-headline text-title-md text-dark-on-surface">
                  Measured Storage Footprint
                </h3>
                <p className="font-body text-label-sm text-dark-on-surface-variant">
                  Proportional split of currently stored UTF-16 payload bytes (browser quota limits
                  vary by engine)
                </p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex flex-col items-end">
                <span className="font-body text-label-sm text-dark-on-surface-variant">
                  Total Items
                </span>
                <span
                  id="inspector-total-count"
                  className="font-mono text-title-lg text-dark-on-surface tabular-nums"
                >
                  {localEntries.length + sessionEntries.length}
                </span>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-body text-label-sm text-dark-on-surface-variant">
                  Measured Size
                </span>
                <span
                  id="inspector-total-bytes"
                  className="font-mono text-title-lg text-dark-secondary tabular-nums"
                >
                  {formatBytes(totalBytes)}
                </span>
              </div>
            </div>
          </div>

          <div className="w-full h-3 rounded-full bg-dark-surface-container-lowest overflow-hidden flex border border-dark-outline-variant/60">
            <div
              id="usage-bar-local"
              className="h-full bg-dark-primary-container transition-all duration-state-change"
              style={{ width: `${localPct}%` }}
            />
            <div
              id="usage-bar-session"
              className="h-full bg-dark-secondary transition-all duration-state-change"
              style={{ width: `${sessionPct}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-label-sm">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-dark-primary-container" aria-hidden="true" />
              <span
                id="usage-label-local"
                className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums"
              >
                localStorage: {formatBytes(localBytes)} ({localEntries.length} keys)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-dark-secondary" aria-hidden="true" />
              <span
                id="usage-label-session"
                className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums"
              >
                sessionStorage: {formatBytes(sessionBytes)} ({sessionEntries.length} keys)
              </span>
            </div>
          </div>
        </div>

        <div className="w-full overflow-x-auto rounded-lg border border-dark-outline-variant bg-dark-surface-container/90">
          <table className="w-full text-left border-collapse">
            <thead className="bg-dark-surface-container-high border-b border-dark-outline-variant">
              <tr>
                <th scope="col" className="px-4 py-3 text-dark-on-surface-variant">
                  <span className="font-body text-label-sm uppercase tracking-wider">Key</span>
                </th>
                <th scope="col" className="px-4 py-3 text-dark-on-surface-variant">
                  <span className="font-body text-label-sm uppercase tracking-wider">Value</span>
                </th>
                <th scope="col" className="px-4 py-3 text-dark-on-surface-variant">
                  <span className="font-body text-label-sm uppercase tracking-wider">
                    Storage Type
                  </span>
                </th>
                <th scope="col" className="px-4 py-3 text-dark-on-surface-variant">
                  <span className="font-body text-label-sm uppercase tracking-wider">Size</span>
                </th>
                <th scope="col" className="px-4 py-3 text-right text-dark-on-surface-variant">
                  <span className="font-body text-label-sm uppercase tracking-wider">Action</span>
                </th>
              </tr>
            </thead>
            <tbody id="inspector-table-body" className="divide-y divide-dark-outline-variant/50">
              {combinedEntries.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center font-body text-body-md text-dark-on-surface-variant"
                  >
                    No storage entries found for this filter.
                  </td>
                </tr>
              ) : (
                combinedEntries.map((item) => {
                  const bytes = calculateUtf16Bytes(item.key, item.value);
                  const isLocal = item.storage === 'localStorage';
                  return (
                    <tr
                      key={`${item.storage}:${item.key}`}
                      className="hover:bg-dark-surface-container-high/40 transition-colors duration-state-change"
                    >
                      <td className="px-4 py-3 font-mono text-mono-md text-dark-on-surface break-all">
                        {item.key}
                      </td>
                      <td className="px-4 py-3 font-mono text-mono-sm text-dark-on-surface-variant break-all max-w-sm">
                        {item.value}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-mono text-mono-sm ${
                            isLocal
                              ? 'bg-dark-primary-container/25 text-dark-primary'
                              : 'bg-dark-secondary/20 text-dark-secondary'
                          }`}
                        >
                          {item.storage}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-mono-sm text-dark-on-surface-variant tabular-nums whitespace-nowrap">
                        {formatBytes(bytes)}
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleDeleteEntry(item)}
                          className="inline-flex items-center px-2.5 py-1 rounded-sm bg-dark-error-container/40 text-dark-error text-label-sm hover:bg-dark-error-container transition-colors duration-state-change"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
