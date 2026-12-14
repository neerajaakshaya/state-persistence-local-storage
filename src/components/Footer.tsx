export function Footer() {
  return (
    <footer className="border-t border-dark-outline-variant/60 bg-dark-surface-container-lowest py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-md bg-dark-primary-container flex items-center justify-center text-dark-on-primary-container">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                layers
              </span>
            </div>
            <span className="font-headline text-title-md text-dark-on-surface">Persistly</span>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm">
            An interactive Web Storage developer playground for testing localStorage,
            sessionStorage, and client-side state persistence.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2.5">
          <h3 className="font-body text-label-lg text-dark-on-surface">Playground</h3>
          <a href="#overview" className="text-body-md text-dark-on-surface-variant hover:text-dark-on-surface">
            Storage Overview
          </a>
          <a href="#playground" className="text-body-md text-dark-on-surface-variant hover:text-dark-on-surface">
            Key-Value Sandbox
          </a>
          <a href="#filters" className="text-body-md text-dark-on-surface-variant hover:text-dark-on-surface">
            Persistent Filters
          </a>
          <a href="#inspector" className="text-body-md text-dark-on-surface-variant hover:text-dark-on-surface">
            Storage Inspector
          </a>
        </div>

        <div className="md:col-span-4 flex flex-col gap-2.5">
          <h3 className="font-body text-label-lg text-dark-on-surface">Documentation</h3>
          <a href="#code-examples" className="text-body-md text-dark-on-surface-variant hover:text-dark-on-surface">
            Web Storage API Snippets
          </a>
          <a href="#code-examples" className="text-body-md text-dark-on-surface-variant hover:text-dark-on-surface">
            JSON Serialization Guide
          </a>
          <a href="#faq" className="text-body-md text-dark-on-surface-variant hover:text-dark-on-surface">
            Storage Lifecycle FAQ
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-dark-outline-variant/40 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-body text-label-sm text-dark-on-surface-variant">
          © 2026 Persistly – State Persistence Playground. All rights reserved.
        </p>
        <p className="font-mono text-mono-sm text-dark-on-surface-variant">
          Built with Semantic HTML &amp; Web Storage APIs
        </p>
      </div>
    </footer>
  );
}
