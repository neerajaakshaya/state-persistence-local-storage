import { useState } from 'react';
import {
  BOOKMARKS_STORAGE_KEY,
  BOOKMARK_RESOURCES,
} from '../data/playgroundData';
import { StorageBridge, safeParseJSON } from '../utils/storageBridge';

interface BookmarksSectionProps {
  syncRevision: number;
  onStorageChange: () => void;
}

export function BookmarksSection({
  syncRevision: _syncRevision,
  onStorageChange,
}: BookmarksSectionProps) {
  const [viewMode, setViewMode] = useState<'all' | 'saved'>('all');

  const rawSaved = safeParseJSON<unknown>(
    StorageBridge.getItem('local', BOOKMARKS_STORAGE_KEY),
    ['bm-1', 'bm-4']
  );
  const savedBookmarks = Array.isArray(rawSaved)
    ? rawSaved.filter((item): item is string => typeof item === 'string')
    : [];

  const toggleBookmark = (id: string) => {
    const next = savedBookmarks.includes(id)
      ? savedBookmarks.filter((item) => item !== id)
      : [...savedBookmarks, id];
    StorageBridge.setItem('local', BOOKMARKS_STORAGE_KEY, JSON.stringify(next));
    onStorageChange();
  };

  const displayedResources =
    viewMode === 'saved'
      ? BOOKMARK_RESOURCES.filter((r) => savedBookmarks.includes(r.id))
      : BOOKMARK_RESOURCES;

  return (
    <section
      id="bookmarks"
      className="py-16 border-b border-dark-outline-variant/40 bg-dark-surface-container-lowest/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
              Bookmarks Manager
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant">
              Save developer guides to your personal reading list. Bookmarks persist in{' '}
              <code className="font-mono text-dark-primary">localStorage</code>.
            </p>
          </div>

          <div
            className="inline-flex p-1 rounded-md bg-dark-surface-container border border-dark-outline-variant self-start"
            role="tablist"
            aria-label="Bookmarks view"
          >
            <button
              id="bm-tab-all"
              type="button"
              role="tab"
              aria-selected={viewMode === 'all'}
              onClick={() => setViewMode('all')}
              className={`px-4 py-2 rounded-DEFAULT font-body text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                viewMode === 'all'
                  ? 'bg-dark-primary-container text-dark-on-primary-container'
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              All Resources
            </button>
            <button
              id="bm-tab-saved"
              type="button"
              role="tab"
              aria-selected={viewMode === 'saved'}
              onClick={() => setViewMode('saved')}
              className={`px-4 py-2 rounded-DEFAULT font-body text-label-lg transition-colors duration-state-change inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${
                viewMode === 'saved'
                  ? 'bg-dark-primary-container text-dark-on-primary-container'
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              <span>Saved Items</span>
              <span
                id="bm-saved-count"
                className="px-2 py-0.5 rounded-full bg-dark-surface-container-high text-dark-secondary font-mono text-mono-sm tabular-nums"
              >
                {savedBookmarks.length}
              </span>
            </button>
          </div>
        </div>

        <div
          id="bookmarks-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {displayedResources.length === 0 ? (
            <div className="md:col-span-2 lg:col-span-3 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-8 text-center font-body text-body-md text-dark-on-surface-variant">
              No saved bookmarks yet. Switch to All Resources and click a bookmark icon to save
              items.
            </div>
          ) : (
            displayedResources.map((r) => {
              const isSaved = savedBookmarks.includes(r.id);
              return (
                <article
                  key={r.id}
                  className="h-full rounded-lg bg-dark-surface-container/90 backdrop-blur-md border border-dark-outline-variant p-6 shadow-lg flex flex-col justify-between gap-4"
                >
                  <header className="flex items-start justify-between gap-3">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline text-title-lg text-dark-on-surface">{r.title}</h3>
                      <p className="font-body text-label-sm text-dark-on-surface-variant">
                        {r.tag}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(r.id)}
                      aria-label={isSaved ? 'Remove bookmark' : 'Bookmark item'}
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-DEFAULT transition-colors duration-state-change shrink-0 ${
                        isSaved
                          ? 'bg-dark-primary-container text-dark-on-primary-container'
                          : 'bg-dark-surface-container-high text-dark-on-surface-variant hover:text-dark-on-surface'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[20px] ${
                          isSaved ? 'material-symbols-filled' : ''
                        }`}
                        aria-hidden="true"
                      >
                        bookmark
                      </span>
                    </button>
                  </header>
                  <p className="font-body text-body-md text-dark-on-surface-variant">{r.desc}</p>
                  <footer className="flex items-center justify-between pt-3 border-t border-dark-outline-variant/50">
                    <span className="font-mono text-mono-sm text-dark-secondary">{r.api}</span>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(r.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-DEFAULT bg-dark-surface-container-high text-dark-on-surface text-label-sm hover:bg-dark-surface-container-highest transition-colors duration-state-change whitespace-nowrap shrink-0"
                    >
                      {isSaved ? 'Remove Bookmark' : 'Save Item'}
                    </button>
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
