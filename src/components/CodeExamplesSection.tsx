import { useState } from 'react';

interface Snippet {
  id: string;
  title: string;
  titleTone: 'primary' | 'secondary';
  colSpanTwo?: boolean;
  plainText: string;
  renderCode: () => React.ReactNode;
}

const SNIPPETS: Snippet[] = [
  {
    id: 'code-set-item',
    title: 'localStorage.setItem()',
    titleTone: 'primary',
    plainText: `// Persist a user preference across browser restarts\nlocalStorage.setItem('persistly.theme', 'dark-navy');`,
    renderCode: () => (
      <>
        <span className="text-dark-on-surface-variant">
          // Persist a user preference across browser restarts
        </span>
        {'\n'}
        <span className="text-dark-primary">localStorage</span>.
        <span className="text-dark-secondary">setItem</span>(
        <span className="text-success">&apos;persistly.theme&apos;</span>,{' '}
        <span className="text-success">&apos;dark-navy&apos;</span>);
      </>
    ),
  },
  {
    id: 'code-get-item',
    title: 'localStorage.getItem()',
    titleTone: 'primary',
    plainText: `// Retrieve value or fall back to a default\nconst theme = localStorage.getItem('persistly.theme') ?? 'dark-navy';`,
    renderCode: () => (
      <>
        <span className="text-dark-on-surface-variant">
          // Retrieve value or fall back to a default
        </span>
        {'\n'}
        <span className="text-dark-primary">const</span> theme ={' '}
        <span className="text-dark-primary">localStorage</span>.
        <span className="text-dark-secondary">getItem</span>(
        <span className="text-success">&apos;persistly.theme&apos;</span>) ??{' '}
        <span className="text-success">&apos;dark-navy&apos;</span>;
      </>
    ),
  },
  {
    id: 'code-remove-item',
    title: 'localStorage.removeItem()',
    titleTone: 'primary',
    plainText: `// Remove a single key without clearing other entries\nlocalStorage.removeItem('persistly.theme');`,
    renderCode: () => (
      <>
        <span className="text-dark-on-surface-variant">
          // Remove a single key without clearing other entries
        </span>
        {'\n'}
        <span className="text-dark-primary">localStorage</span>.
        <span className="text-dark-secondary">removeItem</span>(
        <span className="text-success">&apos;persistly.theme&apos;</span>);
      </>
    ),
  },
  {
    id: 'code-session-set',
    title: 'sessionStorage.setItem()',
    titleTone: 'secondary',
    plainText: `// Store tab-scoped state cleared when the tab closes\nsessionStorage.setItem('wizard.step', '2');`,
    renderCode: () => (
      <>
        <span className="text-dark-on-surface-variant">
          // Store tab-scoped state cleared when the tab closes
        </span>
        {'\n'}
        <span className="text-dark-secondary">sessionStorage</span>.
        <span className="text-dark-secondary">setItem</span>(
        <span className="text-success">&apos;wizard.step&apos;</span>,{' '}
        <span className="text-success">&apos;2&apos;</span>);
      </>
    ),
  },
  {
    id: 'code-json',
    title: 'JSON.stringify() & JSON.parse()',
    titleTone: 'secondary',
    colSpanTwo: true,
    plainText: `// Serialize objects before storing, then parse safely on read\nconst filters = { category: 'Storage', sort: 'priority' };\nlocalStorage.setItem('persistly.filters', JSON.stringify(filters));\n\nconst raw = localStorage.getItem('persistly.filters');\nconst restored = raw ? JSON.parse(raw) : null;`,
    renderCode: () => (
      <>
        <span className="text-dark-on-surface-variant">
          // Serialize objects before storing, then parse safely on read
        </span>
        {'\n'}
        <span className="text-dark-primary">const</span> filters = {'{'} category:{' '}
        <span className="text-success">&apos;Storage&apos;</span>, sort:{' '}
        <span className="text-success">&apos;priority&apos;</span> {'}'};{'\n'}
        <span className="text-dark-primary">localStorage</span>.
        <span className="text-dark-secondary">setItem</span>(
        <span className="text-success">&apos;persistly.filters&apos;</span>,{' '}
        <span className="text-dark-secondary">JSON.stringify</span>(filters));{'\n\n'}
        <span className="text-dark-primary">const</span> raw ={' '}
        <span className="text-dark-primary">localStorage</span>.
        <span className="text-dark-secondary">getItem</span>(
        <span className="text-success">&apos;persistly.filters&apos;</span>);{'\n'}
        <span className="text-dark-primary">const</span> restored = raw ?{' '}
        <span className="text-dark-secondary">JSON.parse</span>(raw) :{' '}
        <span className="text-dark-primary">null</span>;
      </>
    ),
  },
];

export function CodeExamplesSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    const finish = () => {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1600);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(finish).catch(finish);
    } else {
      finish();
    }
  };

  return (
    <section id="code-examples" className="py-16 border-b border-dark-outline-variant/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
            Code Examples
          </h2>
          <p className="font-body text-body-lg text-dark-on-surface-variant text-balance">
            Copy-ready JavaScript patterns for reading, writing, removing, and serializing Web
            Storage data.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SNIPPETS.map((snippet) => {
            const isCopied = copiedId === snippet.id;
            return (
              <article
                key={snippet.id}
                className={`rounded-lg bg-dark-surface-container-lowest border border-dark-outline-variant overflow-hidden flex flex-col ${
                  snippet.colSpanTwo ? 'lg:col-span-2' : ''
                }`}
              >
                <header className="px-4 py-3 bg-dark-surface-container-high border-b border-dark-outline-variant flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-mono-md ${
                      snippet.titleTone === 'primary'
                        ? 'text-dark-primary'
                        : 'text-dark-secondary'
                    }`}
                  >
                    {snippet.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(snippet.id, snippet.plainText)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-DEFAULT bg-dark-surface-container text-dark-on-surface text-label-sm hover:bg-dark-surface-container-highest transition-colors duration-state-change whitespace-nowrap shrink-0"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      {isCopied ? 'check' : 'content_copy'}
                    </span>
                    <span>{isCopied ? 'Copied!' : 'Copy'}</span>
                  </button>
                </header>
                <pre className="p-4 overflow-x-auto font-mono text-mono-md leading-relaxed text-dark-on-surface">
                  <code>{snippet.renderCode()}</code>
                </pre>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
