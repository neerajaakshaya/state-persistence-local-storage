import { useState } from 'react';

interface NavbarProps {
  usingFallback: boolean;
}

const NAV_LINKS = [
  { href: '#overview', label: 'Overview' },
  { href: '#playground', label: 'Playground' },
  { href: '#filters', label: 'Filters' },
  { href: '#bookmarks', label: 'Bookmarks' },
  { href: '#smart-form', label: 'Smart Form' },
  { href: '#inspector', label: 'Inspector' },
  { href: '#code-examples', label: 'Docs' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar({ usingFallback }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-dark-outline-variant/60 bg-dark-surface/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#hero"
          className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-secondary rounded-DEFAULT whitespace-nowrap shrink-0"
        >
          <div className="w-9 h-9 rounded-md bg-dark-primary-container flex items-center justify-center text-dark-on-primary-container shadow-sm">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              layers
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-dark-on-surface leading-none">
              Persistly
            </span>
            <span className="font-body text-label-sm text-dark-on-surface-variant">
              State Playground
            </span>
          </div>
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div
            id="storage-mode-badge"
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark-surface-container-high border border-dark-outline-variant/70 whitespace-nowrap shrink-0"
          >
            <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
            <span
              id="storage-mode-text"
              className="font-mono text-mono-sm text-dark-on-surface tabular-nums"
            >
              {usingFallback ? 'Memory Fallback (Sandbox)' : 'Web Storage Active'}
            </span>
          </div>
          <button
            id="mobile-menu-btn"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface hover:bg-dark-surface-container-highest transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-dark-outline-variant/60 bg-dark-surface-container-low px-4 py-4"
        >
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-DEFAULT text-label-lg text-dark-on-surface-variant hover:bg-dark-surface-container-high hover:text-dark-on-surface"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
