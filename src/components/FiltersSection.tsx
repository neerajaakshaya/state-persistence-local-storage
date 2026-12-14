import {
  DEFAULT_FILTERS,
  FILTERS_STORAGE_KEY,
  FilterState,
  SAMPLE_TASKS,
} from '../data/playgroundData';
import { StorageBridge, safeParseJSON } from '../utils/storageBridge';

interface FiltersSectionProps {
  syncRevision: number;
  onStorageChange: () => void;
}

export function FiltersSection({ syncRevision: _syncRevision, onStorageChange }: FiltersSectionProps) {
  const stored = safeParseJSON<Partial<FilterState>>(
    StorageBridge.getItem('local', FILTERS_STORAGE_KEY),
    {}
  );
  const filters: FilterState = {
    ...DEFAULT_FILTERS,
    ...stored,
  };

  const updateFilters = (patch: Partial<FilterState>) => {
    const next = { ...filters, ...patch };
    StorageBridge.setItem('local', FILTERS_STORAGE_KEY, JSON.stringify(next));
    onStorageChange();
  };

  const handleReset = () => {
    StorageBridge.setItem('local', FILTERS_STORAGE_KEY, JSON.stringify(DEFAULT_FILTERS));
    onStorageChange();
  };

  const q = filters.search.trim().toLowerCase();
  const filteredTasks = SAMPLE_TASKS.filter((t) => {
    const matchSearch =
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.summary.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q);
    const matchCategory = filters.category === 'all' || t.category === filters.category;
    const matchStatus = filters.status === 'all' || t.status === filters.status;
    return matchSearch && matchCategory && matchStatus;
  }).sort((a, b) => {
    if (filters.sort === 'title') return a.title.localeCompare(b.title);
    if (filters.sort === 'recent') return b.updated.localeCompare(a.updated);
    return b.priority - a.priority;
  });

  return (
    <section id="filters" className="py-16 border-b border-dark-outline-variant/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
              Persistent Filters
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant">
              Filter and sort tasks below. Your active query, category, status, and sort order
              survive page refreshes via{' '}
              <code className="font-mono text-dark-secondary">localStorage</code>.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-mono-sm text-dark-secondary">
              Synced to localStorage
            </span>
            <button
              id="filter-reset-btn"
              type="button"
              onClick={handleReset}
              className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-md bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface text-label-lg hover:bg-dark-surface-container-highest transition-colors duration-state-change whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                restart_alt
              </span>
              <span>Reset Filters</span>
            </button>
          </div>
        </div>

        <div className="rounded-lg bg-dark-surface-container/90 border border-dark-outline-variant p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-body text-label-sm text-dark-on-surface-variant">
              Search Tasks
            </span>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined text-[18px] text-dark-on-surface-variant absolute left-3 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                id="filter-search"
                type="search"
                value={filters.search}
                onChange={(e) => updateFilters({ search: e.target.value })}
                placeholder="Search title or tag..."
                className="w-full rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant pl-9 pr-3 py-2 font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-dark-secondary focus:ring-1 focus:ring-dark-secondary focus:outline-none"
              />
            </div>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-label-sm text-dark-on-surface-variant">Category</span>
            <select
              id="filter-category"
              value={filters.category}
              onChange={(e) => updateFilters({ category: e.target.value })}
              className="w-full rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant px-3 py-2 font-body text-body-md text-dark-on-surface focus:border-dark-secondary focus:ring-1 focus:ring-dark-secondary focus:outline-none"
            >
              <option value="all">All Categories</option>
              <option value="Storage">Storage</option>
              <option value="Sync">Sync</option>
              <option value="Forms">Forms</option>
              <option value="Security">Security</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-label-sm text-dark-on-surface-variant">Status</span>
            <select
              id="filter-status"
              value={filters.status}
              onChange={(e) => updateFilters({ status: e.target.value })}
              className="w-full rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant px-3 py-2 font-body text-body-md text-dark-on-surface focus:border-dark-secondary focus:ring-1 focus:ring-dark-secondary focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="Active">Active</option>
              <option value="In Review">In Review</option>
              <option value="Completed">Completed</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-label-sm text-dark-on-surface-variant">Sort By</span>
            <select
              id="filter-sort"
              value={filters.sort}
              onChange={(e) =>
                updateFilters({ sort: e.target.value as FilterState['sort'] })
              }
              className="w-full rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant px-3 py-2 font-body text-body-md text-dark-on-surface focus:border-dark-secondary focus:ring-1 focus:ring-dark-secondary focus:outline-none"
            >
              <option value="priority">Priority (High to Low)</option>
              <option value="title">Title (A–Z)</option>
              <option value="recent">Recently Updated</option>
            </select>
          </label>
        </div>

        <div
          id="filter-results-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {filteredTasks.length === 0 ? (
            <div className="md:col-span-2 lg:col-span-3 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-8 text-center font-body text-body-md text-dark-on-surface-variant">
              No tasks match the current filters. Try resetting filters.
            </div>
          ) : (
            filteredTasks.map((t) => {
              const statusClass =
                t.status === 'Active'
                  ? 'bg-dark-secondary/20 text-dark-secondary'
                  : t.status === 'Completed'
                    ? 'bg-success/20 text-success'
                    : 'bg-dark-primary-container/25 text-dark-primary';

              return (
                <article
                  key={t.id}
                  className="h-full rounded-lg bg-dark-surface-container/90 border border-dark-outline-variant p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-dark-surface-container-high font-mono text-mono-sm text-dark-on-surface-variant">
                        {t.category}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full font-body text-label-sm ${statusClass}`}>
                        {t.status}
                      </span>
                    </div>
                    <h3 className="font-headline text-title-md text-dark-on-surface">{t.title}</h3>
                    <p className="font-body text-body-md text-dark-on-surface-variant">
                      {t.summary}
                    </p>
                  </div>
                  <footer className="pt-3 border-t border-dark-outline-variant/40 flex items-center justify-between text-label-sm text-dark-on-surface-variant">
                    <span className="font-mono tabular-nums">{t.updated}</span>
                    <span>Priority P{t.priority}</span>
                  </footer>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
