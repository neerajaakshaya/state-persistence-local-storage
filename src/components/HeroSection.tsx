interface HeroSectionProps {
  localCount: number;
  sessionCount: number;
}

export function HeroSection({ localCount, sessionCount }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-dark-outline-variant/40 bg-dark-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-dark-surface-container border border-dark-outline-variant">
              <span className="material-symbols-outlined text-[16px] text-dark-secondary" aria-hidden="true">
                bolt
              </span>
              <span className="font-body text-label-sm text-dark-on-surface-variant">
                Interactive Browser Storage Developer Lab
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
              Your Data. Your State. Always in Sync.
            </h1>

            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Explore browser storage and build experiences that remember users. Test live key-value
              mutations, persistent filters, saved bookmarks, and autosaving forms powered by real
              Web Storage APIs.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#playground"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-dark-primary-container text-dark-on-primary-container font-body text-label-lg hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-secondary transition-colors duration-state-change shadow-md whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  terminal
                </span>
                <span>Explore Playground</span>
              </a>

              <a
                href="#code-examples"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant font-body text-label-lg hover:bg-dark-surface-container-highest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-secondary transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  menu_book
                </span>
                <span>View Documentation</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl bg-dark-surface-container/90 backdrop-blur-md border border-dark-outline-variant p-6 shadow-xl flex flex-col gap-5">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-dark-outline-variant/60">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-dark-secondary text-[20px]" aria-hidden="true">
                    hub
                  </span>
                  <span className="font-headline text-title-md text-dark-on-surface">
                    Browser Storage Architecture
                  </span>
                </div>
                <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                  window.Storage
                </span>
              </div>

              <div className="rounded-lg bg-dark-surface-container-lowest border border-dark-outline-variant/80 p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-dark-surface-container-high flex items-center justify-center text-dark-on-surface shrink-0">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      web
                    </span>
                  </div>
                  <div>
                    <p className="font-body text-label-lg text-dark-on-surface">
                      Application UI State
                    </p>
                    <p className="font-mono text-mono-sm text-dark-on-surface-variant">
                      JSON.stringify() / JSON.parse()
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-dark-surface-container-high text-dark-secondary font-mono text-mono-sm whitespace-nowrap shrink-0">
                  Live Sync
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-lg bg-dark-surface-container-low border border-dark-primary/40 p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-mono-md text-dark-primary">localStorage</span>
                    <span className="material-symbols-outlined text-dark-primary text-[18px]" aria-hidden="true">
                      hard_drive
                    </span>
                  </div>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    Persists across browser restarts &amp; shared across same-origin tabs.
                  </p>
                  <div className="pt-2 border-t border-dark-outline-variant/40 flex items-center justify-between">
                    <span className="font-body text-label-sm text-dark-on-surface-variant">
                      Active Keys
                    </span>
                    <span
                      id="hero-local-count"
                      className="font-mono text-mono-md text-dark-primary tabular-nums"
                    >
                      {localCount}
                    </span>
                  </div>
                </div>

                <div className="rounded-lg bg-dark-surface-container-low border border-dark-secondary/40 p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-mono-md text-dark-secondary">sessionStorage</span>
                    <span className="material-symbols-outlined text-dark-secondary text-[18px]" aria-hidden="true">
                      tab
                    </span>
                  </div>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    Scoped to the current tab lifecycle; cleared when the tab closes.
                  </p>
                  <div className="pt-2 border-t border-dark-outline-variant/40 flex items-center justify-between">
                    <span className="font-body text-label-sm text-dark-on-surface-variant">
                      Active Keys
                    </span>
                    <span
                      id="hero-session-count"
                      className="font-mono text-mono-md text-dark-secondary tabular-nums"
                    >
                      {sessionCount}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
