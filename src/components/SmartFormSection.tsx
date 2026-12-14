import { useEffect, useState } from 'react';
import { SMART_FORM_STORAGE_KEY, SmartFormData } from '../data/playgroundData';
import { StorageBridge, safeParseJSON } from '../utils/storageBridge';

interface SmartFormSectionProps {
  syncRevision: number;
  crossTabNotice: string | null;
  onDismissCrossTabNotice: () => void;
  onStorageChange: () => void;
}

const EMPTY_FORM: SmartFormData = {
  fullName: '',
  email: '',
  role: '',
  environment: 'Production',
  notes: '',
  updates: false,
};

export function SmartFormSection({
  syncRevision,
  crossTabNotice,
  onDismissCrossTabNotice,
  onStorageChange,
}: SmartFormSectionProps) {
  const [formData, setFormData] = useState<SmartFormData>(() => {
    const restored = safeParseJSON<Partial<SmartFormData> | null>(
      StorageBridge.getItem('local', SMART_FORM_STORAGE_KEY),
      null
    );
    return restored ? { ...EMPTY_FORM, ...restored } : EMPTY_FORM;
  });

  const [autosaveStatus, setAutosaveStatus] = useState<string>(() => {
    const restored = safeParseJSON<Partial<SmartFormData> | null>(
      StorageBridge.getItem('local', SMART_FORM_STORAGE_KEY),
      null
    );
    return restored ? 'Restored from localStorage' : 'Ready';
  });

  // Sync if persistly.smartForm is deleted or modified from Inspector/Playground/another tab
  useEffect(() => {
    const raw = StorageBridge.getItem('local', SMART_FORM_STORAGE_KEY);
    if (raw === null) {
      setFormData(EMPTY_FORM);
      setAutosaveStatus((prev) =>
        prev === 'Autosaved just now' || prev === 'Restored from localStorage'
          ? 'Saved data cleared'
          : prev
      );
      return;
    }
    const parsed = safeParseJSON<Partial<SmartFormData> | null>(raw, null);
    if (parsed) {
      setFormData({ ...EMPTY_FORM, ...parsed });
    }
  }, [syncRevision]);

  const updateField = <K extends keyof SmartFormData>(field: K, value: SmartFormData[K]) => {
    const next = { ...formData, [field]: value };
    setFormData(next);
    StorageBridge.setItem('local', SMART_FORM_STORAGE_KEY, JSON.stringify(next));
    setAutosaveStatus('Autosaved just now');
    onStorageChange();
  };

  const handleClear = () => {
    StorageBridge.removeItem('local', SMART_FORM_STORAGE_KEY);
    setFormData(EMPTY_FORM);
    setAutosaveStatus('Saved data cleared');
    onStorageChange();
  };

  return (
    <section id="smart-form" className="py-16 border-b border-dark-outline-variant/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
              Smart Form Persistence
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant">
              Every keystroke is automatically serialized to{' '}
              <code className="font-mono text-dark-secondary">localStorage</code>. Refresh the page
              mid-entry and your draft restores seamlessly.
            </p>

            <div className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-5 flex flex-col gap-3 mt-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-label-lg text-dark-on-surface">
                  Autosave Status
                </span>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-surface-container-high">
                  <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
                  <span id="form-autosave-text" className="font-mono text-mono-sm text-dark-on-surface">
                    {autosaveStatus}
                  </span>
                </div>
              </div>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Draft key: <code className="font-mono text-dark-primary">{SMART_FORM_STORAGE_KEY}</code>
              </p>
              <button
                id="form-clear-btn"
                type="button"
                onClick={handleClear}
                className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-md bg-dark-error-container text-dark-on-error-container font-body text-label-lg hover:opacity-90 transition-colors duration-state-change mt-1"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  delete_sweep
                </span>
                <span>Clear Saved Data</span>
              </button>
            </div>

            {formData.updates && crossTabNotice && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-md px-4 py-3 border border-dark-secondary bg-dark-surface-container-high text-dark-secondary flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    sync
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface">
                    {crossTabNotice}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Dismiss cross-tab notice"
                  onClick={onDismissCrossTabNotice}
                  className="text-dark-on-surface-variant hover:text-dark-on-surface"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <form
              id="smart-profile-form"
              onSubmit={(e) => e.preventDefault()}
              className="rounded-lg bg-dark-surface-container/90 backdrop-blur-md border border-dark-outline-variant p-6 sm:p-8 flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-label-lg text-dark-on-surface">Full Name</span>
                  <input
                    id="form-name"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Maya Lin"
                    className="w-full rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant px-3.5 py-2.5 font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-dark-secondary focus:ring-1 focus:ring-dark-secondary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-label-lg text-dark-on-surface">
                    Developer Email
                  </span>
                  <input
                    id="form-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="maya@persistly.dev"
                    className="w-full rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant px-3.5 py-2.5 font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-dark-secondary focus:ring-1 focus:ring-dark-secondary focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-label-lg text-dark-on-surface">
                    Role / Discipline
                  </span>
                  <input
                    id="form-role"
                    name="role"
                    type="text"
                    value={formData.role}
                    onChange={(e) => updateField('role', e.target.value)}
                    placeholder="Frontend Systems Engineer"
                    className="w-full rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant px-3.5 py-2.5 font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-dark-secondary focus:ring-1 focus:ring-dark-secondary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-label-lg text-dark-on-surface">
                    Target Environment
                  </span>
                  <select
                    id="form-env"
                    name="environment"
                    value={formData.environment}
                    onChange={(e) =>
                      updateField(
                        'environment',
                        e.target.value as SmartFormData['environment']
                      )
                    }
                    className="w-full rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant px-3.5 py-2.5 font-body text-body-md text-dark-on-surface focus:border-dark-secondary focus:ring-1 focus:ring-dark-secondary focus:outline-none"
                  >
                    <option value="Production">Production</option>
                    <option value="Staging">Staging</option>
                    <option value="Local">Local</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-lg text-dark-on-surface">
                  Workspace Notes
                </span>
                <textarea
                  id="form-notes"
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  placeholder="Notes about your state persistence strategy..."
                  className="w-full rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant px-3.5 py-2.5 font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-dark-secondary focus:ring-1 focus:ring-dark-secondary focus:outline-none"
                />
              </label>

              <label className="inline-flex items-center gap-3 cursor-pointer select-none">
                <input
                  id="form-updates"
                  name="updates"
                  type="checkbox"
                  checked={formData.updates}
                  onChange={(e) => updateField('updates', e.target.checked)}
                  className="w-4 h-4 rounded-sm bg-dark-surface-container-lowest border-dark-outline-variant text-dark-primary-container focus:ring-dark-secondary"
                />
                <span className="font-body text-body-md text-dark-on-surface-variant">
                  Enable cross-tab storage event notifications
                </span>
              </label>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
