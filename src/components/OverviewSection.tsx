const COMPARISON_ROWS = [
  {
    characteristic: 'Data Lifetime',
    local: 'Persists until explicitly cleared',
    session: 'Cleared when the page session / tab closes',
  },
  {
    characteristic: 'Tab & Window Scope',
    local: 'Shared across all tabs on the same origin',
    session: 'Isolated per individual browser tab',
  },
  {
    characteristic: 'Survives Page Refresh',
    local: 'Yes',
    session: 'Yes',
  },
  {
    characteristic: 'Value Format',
    local: 'UTF-16 Strings (use JSON for objects)',
    session: 'UTF-16 Strings (use JSON for objects)',
  },
  {
    characteristic: 'Sent with HTTP Requests',
    local: 'Never (client-side only)',
    session: 'Never (client-side only)',
  },
];

export function OverviewSection() {
  return (
    <section id="overview" className="py-16 border-b border-dark-outline-variant/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
            Storage Overview
          </h2>
          <p className="font-body text-body-lg text-dark-on-surface-variant">
            Both APIs share the same synchronous key-value interface, but differ in lifetime and tab
            isolation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <article className="h-full rounded-lg bg-dark-surface-container/90 backdrop-blur-md border border-dark-outline-variant p-6 shadow-lg flex flex-col gap-4">
            <header className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-title-lg text-dark-on-surface">localStorage</h3>
                <p className="font-mono text-mono-sm text-dark-primary">Persistent Origin Storage</p>
              </div>
              <div className="w-10 h-10 rounded-md bg-dark-primary-container/25 flex items-center justify-center text-dark-primary shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  database
                </span>
              </div>
            </header>
            <div className="flex flex-col gap-3">
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Retains data with no expiration date. Values survive page reloads, closed tabs, and
                full browser restarts until explicitly removed by your app or the user.
              </p>
              <ul className="flex flex-col gap-2 text-body-md text-dark-on-surface">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-dark-primary" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Ideal for themes, saved filters, and bookmarks</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-dark-primary" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Shared across all tabs from the same origin</span>
                </li>
              </ul>
            </div>
          </article>

          <article className="h-full rounded-lg bg-dark-surface-container/90 backdrop-blur-md border border-dark-outline-variant p-6 shadow-lg flex flex-col gap-4">
            <header className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-title-lg text-dark-on-surface">sessionStorage</h3>
                <p className="font-mono text-mono-sm text-dark-secondary">Ephemeral Tab Storage</p>
              </div>
              <div className="w-10 h-10 rounded-md bg-dark-secondary/15 flex items-center justify-center text-dark-secondary shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  schedule
                </span>
              </div>
            </header>
            <div className="flex flex-col gap-3">
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Maintains a separate storage area for each open tab or window. Data survives page
                refreshes in that tab, but is cleared immediately when the tab closes.
              </p>
              <ul className="flex flex-col gap-2 text-body-md text-dark-on-surface">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-dark-secondary" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Ideal for multi-step wizards and transient drafts</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-dark-secondary" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Isolated per browser tab for parallel workflows</span>
                </li>
              </ul>
            </div>
          </article>
        </div>

        <div className="w-full overflow-x-auto rounded-lg border border-dark-outline-variant bg-dark-surface-container/90">
          <table className="w-full text-left border-collapse">
            <thead className="bg-dark-surface-container-high border-b border-dark-outline-variant">
              <tr>
                <th scope="col" className="px-5 py-3.5 text-dark-on-surface-variant">
                  <span className="font-body text-label-sm uppercase tracking-wider">
                    Characteristic
                  </span>
                </th>
                <th scope="col" className="px-5 py-3.5 text-dark-primary">
                  <span className="font-mono text-mono-md">localStorage</span>
                </th>
                <th scope="col" className="px-5 py-3.5 text-dark-secondary">
                  <span className="font-mono text-mono-md">sessionStorage</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-outline-variant/50">
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.characteristic}
                  className="hover:bg-dark-surface-container-high/40 transition-colors duration-state-change"
                >
                  <td className="px-5 py-3.5 font-body text-label-lg text-dark-on-surface">
                    {row.characteristic}
                  </td>
                  <td className="px-5 py-3.5 font-body text-body-md text-dark-on-surface-variant">
                    {row.local}
                  </td>
                  <td className="px-5 py-3.5 font-body text-body-md text-dark-on-surface-variant">
                    {row.session}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
