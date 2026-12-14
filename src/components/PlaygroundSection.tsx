import { useState } from 'react';
import { StorageBridge, StorageEntry, StorageKind } from '../utils/storageBridge';

interface PlaygroundSectionProps {
  localEntries: StorageEntry[];
  sessionEntries: StorageEntry[];
  onStorageChange: () => void;
}

interface NoticeState {
  message: string;
  isError: boolean;
}

export function PlaygroundSection({
  localEntries,
  sessionEntries,
  onStorageChange,
}: PlaygroundSectionProps) {
  const [activeStorage, setActiveStorage] = useState<StorageKind>('local');
  const [keyInput, setKeyInput] = useState('');
  const [valueInput, setValueInput] = useState('');
  const [notice, setNotice] = useState<NoticeState | null>(null);

  const entries = activeStorage === 'local' ? localEntries : sessionEntries;
  const storageLabel = activeStorage === 'local' ? 'localStorage' : 'sessionStorage';

  const handleSave = () => {
    const key = keyInput.trim();
    if (!key) {
      setNotice({ message: 'Please enter a storage key before saving.', isError: true });
      return;
    }
    const res = StorageBridge.setItem(activeStorage, key, valueInput);
    if (!res.ok) {
      setNotice({ message: res.error || 'Storage write failed.', isError: true });
      return;
    }
    setNotice({ message: `Saved "${key}" to ${storageLabel}.`, isError: false });
    onStorageChange();
  };

  const handleRetrieve = () => {
    const key = keyInput.trim();
    if (!key) {
      setNotice({ message: 'Enter a key to retrieve its value.', isError: true });
      return;
    }
    const val = StorageBridge.getItem(activeStorage, key);
    if (val === null) {
      setNotice({ message: `Key "${key}" was not found in ${storageLabel}.`, isError: true });
      return;
    }
    setValueInput(val);
    setNotice({ message: `Retrieved "${key}" successfully.`, isError: false });
  };

  const handleUpdate = () => {
    const key = keyInput.trim();
    if (!key) {
      setNotice({ message: 'Enter an existing key to update.', isError: true });
      return;
    }
    if (StorageBridge.getItem(activeStorage, key) === null) {
      setNotice({
        message: `Key "${key}" does not exist yet. Use Save to create it.`,
        isError: true,
      });
      return;
    }
    const res = StorageBridge.setItem(activeStorage, key, valueInput);
    if (!res.ok) {
      setNotice({ message: res.error || 'Storage update failed.', isError: true });
      return;
    }
    setNotice({ message: `Updated "${key}" in ${storageLabel}.`, isError: false });
    onStorageChange();
  };

  const handleDelete = () => {
    const key = keyInput.trim();
    if (!key) {
      setNotice({ message: 'Enter a key to delete.', isError: true });
      return;
    }
    if (StorageBridge.getItem(activeStorage, key) === null) {
      setNotice({ message: `Key "${key}" does not exist in ${storageLabel}.`, isError: true });
      return;
    }
    StorageBridge.removeItem(activeStorage, key);
    setValueInput('');
    setNotice({ message: `Deleted "${key}".`, isError: false });
    onStorageChange();
  };

  const handleLoadRow = (key: string) => {
    setKeyInput(key);
    setValueInput(StorageBridge.getItem(activeStorage, key) || '');
    setNotice({ message: `Loaded "${key}" into editor.`, isError: false });
  };

  const handleDeleteRow = (key: string) => {
    StorageBridge.removeItem(activeStorage, key);
    setNotice({ message: `Deleted "${key}" from ${storageLabel}.`, isError: false });
    onStorageChange();
  };

  return (
    <section
      id="playground"
      className="py-16 border-b border-dark-outline-variant/40 bg-dark-surface-container-lowest/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
              Interactive Storage Playground
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant">
              Write, retrieve, update, and delete real key-value pairs in either storage engine.
            </p>
          </div>

          <div
            className="inline-flex p-1 rounded-md bg-dark-surface-container border border-dark-outline-variant self-start"
            role="group"
            aria-label="Select storage API"
          >
            <button
              id="pg-select-local"
              type="button"
              onClick={() => setActiveStorage('local')}
              className={`px-4 py-2 rounded-DEFAULT font-mono text-mono-md transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                activeStorage === 'local'
                  ? 'bg-dark-primary-container text-dark-on-primary-container'
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              localStorage
            </button>
            <button
              id="pg-select-session"
              type="button"
              onClick={() => setActiveStorage('session')}
              className={`px-4 py-2 rounded-DEFAULT font-mono text-mono-md transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                activeStorage === 'session'
                  ? 'bg-dark-secondary text-dark-on-secondary'
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              sessionStorage
            </button>
          </div>
        </div>

        {notice && (
          <div
            id="pg-notification"
            role="status"
            aria-live="polite"
            className={`rounded-md px-4 py-3 border flex items-center justify-between gap-3 ${
              notice.isError
                ? 'bg-dark-error-container/30 border-dark-error text-dark-error'
                : 'bg-dark-surface-container-high border-success text-success'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {notice.isError ? 'error' : 'check_circle'}
              </span>
              <span className="font-body text-body-md">{notice.message}</span>
            </div>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setNotice(null)}
              className="text-dark-on-surface-variant hover:text-dark-on-surface"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 rounded-lg bg-dark-surface-container/90 backdrop-blur-md border border-dark-outline-variant p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-title-lg text-dark-on-surface">Key-Value Editor</h3>
              <span
                className={`px-2.5 py-1 rounded-full font-mono text-mono-sm ${
                  activeStorage === 'local'
                    ? 'bg-dark-primary-container/25 text-dark-primary'
                    : 'bg-dark-secondary/20 text-dark-secondary'
                }`}
              >
                {storageLabel}
              </span>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-body text-label-lg text-dark-on-surface">Storage Key</span>
              <input
                id="pg-key-input"
                type="text"
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="e.g. persistly.demo.user"
                className="w-full rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant px-3.5 py-2.5 font-mono text-mono-md text-dark-on-surface placeholder:text-dark-outline focus:border-dark-secondary focus:ring-1 focus:ring-dark-secondary focus:outline-none transition-colors duration-state-change"
              />
              <span className="font-body text-label-sm text-dark-on-surface-variant">
                Required for all storage operations
              </span>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-body text-label-lg text-dark-on-surface">
                Storage Value (String or JSON)
              </span>
              <textarea
                id="pg-value-input"
                rows={3}
                value={valueInput}
                onChange={(e) => setValueInput(e.target.value)}
                placeholder='e.g. {"role":"Lead Architect","theme":"navy"}'
                className="w-full rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant px-3.5 py-2.5 font-mono text-mono-md text-dark-on-surface placeholder:text-dark-outline focus:border-dark-secondary focus:ring-1 focus:ring-dark-secondary focus:outline-none transition-colors duration-state-change"
              />
            </label>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                id="pg-btn-save"
                type="button"
                onClick={handleSave}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-dark-primary-container text-dark-on-primary-container font-body text-label-lg hover:opacity-90 transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  save
                </span>
                <span>Save</span>
              </button>
              <button
                id="pg-btn-retrieve"
                type="button"
                onClick={handleRetrieve}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-body text-label-lg hover:bg-dark-surface-container-highest transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  search
                </span>
                <span>Retrieve</span>
              </button>
              <button
                id="pg-btn-update"
                type="button"
                onClick={handleUpdate}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-dark-secondary text-dark-on-secondary font-body text-label-lg hover:opacity-90 transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  edit
                </span>
                <span>Update</span>
              </button>
              <button
                id="pg-btn-delete"
                type="button"
                onClick={handleDelete}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-dark-error-container text-dark-on-error-container font-body text-label-lg hover:opacity-90 transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  delete
                </span>
                <span>Delete</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-title-lg text-dark-on-surface">
                Saved Key-Value Pairs
              </h3>
              <span
                id="pg-table-count"
                className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums"
              >
                {entries.length} {entries.length === 1 ? 'item' : 'items'}
              </span>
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
                    <th scope="col" className="px-4 py-3 text-right text-dark-on-surface-variant">
                      <span className="font-body text-label-sm uppercase tracking-wider">
                        Actions
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody id="pg-table-body" className="divide-y divide-dark-outline-variant/50">
                  {entries.length === 0 ? (
                    <tr>
                      <td
                        colSpan={3}
                        className="px-4 py-8 text-center font-body text-body-md text-dark-on-surface-variant"
                      >
                        No keys stored in {storageLabel} yet. Add one using the editor.
                      </td>
                    </tr>
                  ) : (
                    entries.map((item) => (
                      <tr
                        key={item.key}
                        className="hover:bg-dark-surface-container-high/40 transition-colors duration-state-change"
                      >
                        <td className="px-4 py-3 font-mono text-mono-md text-dark-secondary break-all">
                          {item.key}
                        </td>
                        <td className="px-4 py-3 font-mono text-mono-sm text-dark-on-surface break-all max-w-xs">
                          {item.value}
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleLoadRow(item.key)}
                            className="inline-flex items-center px-2.5 py-1 rounded-sm bg-dark-surface-container-high text-dark-on-surface text-label-sm hover:bg-dark-surface-container-highest mr-1.5"
                          >
                            Load
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteRow(item.key)}
                            className="inline-flex items-center px-2.5 py-1 rounded-sm bg-dark-error-container/40 text-dark-error text-label-sm hover:bg-dark-error-container"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
