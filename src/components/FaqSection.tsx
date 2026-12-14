import { useState } from 'react';
import { FAQ_ITEMS } from '../data/playgroundData';

export function FaqSection() {
  const [openIds, setOpenIds] = useState<string[]>(['faq-1']);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="faq" className="py-16 bg-dark-surface-container-lowest/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
            Frequently Asked Questions
          </h2>
          <p className="font-body text-body-lg text-dark-on-surface-variant">
            Key concepts behind browser storage persistence, tab lifecycles, and serialization.
          </p>
        </div>

        <div id="faq-accordion" className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="rounded-lg bg-dark-surface-container border border-dark-outline-variant overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-dark-surface-container-high/50 transition-colors duration-state-change"
                >
                  <span className="font-headline text-title-md text-dark-on-surface">
                    {item.question}
                  </span>
                  <span
                    className={`material-symbols-outlined text-dark-on-surface-variant transition-transform duration-state-change shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-body-md text-dark-on-surface-variant">
                    <p className="text-balance">
                      {item.answerParts.map((part, idx) =>
                        part.type === 'code' ? (
                          <code key={idx} className="font-mono text-dark-on-surface">
                            {part.content}
                          </code>
                        ) : (
                          <span key={idx}>{part.content}</span>
                        )
                      )}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
