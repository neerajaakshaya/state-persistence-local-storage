export interface TaskItem {
  id: number;
  title: string;
  category: 'Storage' | 'Sync' | 'Forms' | 'Security';
  status: 'Active' | 'In Review' | 'Completed';
  priority: number;
  updated: string;
  summary: string;
}

export interface FilterState {
  search: string;
  category: string;
  status: string;
  sort: 'priority' | 'title' | 'recent';
}

export interface BookmarkResource {
  id: string;
  title: string;
  tag: string;
  api: string;
  desc: string;
}

export interface SmartFormData {
  fullName: string;
  email: string;
  role: string;
  environment: 'Production' | 'Staging' | 'Local';
  notes: string;
  updates: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answerParts: Array<{ type: 'text' | 'code'; content: string }>;
}

export const FILTERS_STORAGE_KEY = 'persistly.filters';
export const BOOKMARKS_STORAGE_KEY = 'persistly.bookmarks';
export const SMART_FORM_STORAGE_KEY = 'persistly.smartForm';

export const DEFAULT_FILTERS: FilterState = {
  search: '',
  category: 'all',
  status: 'all',
  sort: 'priority',
};

export const SAMPLE_TASKS: TaskItem[] = [
  {
    id: 1,
    title: 'Serialize User Preferences',
    category: 'Storage',
    status: 'Active',
    priority: 3,
    updated: '2026-12-14',
    summary: 'Store theme, density, and sidebar state cleanly with JSON.stringify.',
  },
  {
    id: 2,
    title: 'Cross-Tab Storage Listener',
    category: 'Sync',
    status: 'Active',
    priority: 3,
    updated: '2026-12-13',
    summary: 'Listen to window storage events to keep multiple open tabs aligned.',
  },
  {
    id: 3,
    title: 'Checkout Draft Autosave',
    category: 'Forms',
    status: 'In Review',
    priority: 2,
    updated: '2026-12-12',
    summary: 'Debounce form input writes to prevent data loss on accidental refresh.',
  },
  {
    id: 4,
    title: 'Sanitize Stored Payloads',
    category: 'Security',
    status: 'Active',
    priority: 3,
    updated: '2026-12-11',
    summary: 'Validate parsed JSON schemas and never store sensitive auth tokens.',
  },
  {
    id: 5,
    title: 'Tab-Scoped Wizard State',
    category: 'Storage',
    status: 'Completed',
    priority: 1,
    updated: '2026-12-10',
    summary: 'Isolate multi-step onboarding progress inside sessionStorage.',
  },
  {
    id: 6,
    title: 'QuotaExceededError Handler',
    category: 'Security',
    status: 'In Review',
    priority: 2,
    updated: '2026-12-09',
    summary: 'Wrap setItem calls in try/catch to handle full storage gracefully.',
  },
];

export const BOOKMARK_RESOURCES: BookmarkResource[] = [
  {
    id: 'bm-1',
    title: 'State Sync Patterns',
    tag: 'Architecture',
    api: 'localStorage',
    desc: 'Synchronize filter state and preferences across tabs using storage events.',
  },
  {
    id: 'bm-2',
    title: 'Safe JSON Serialization',
    tag: 'Best Practice',
    api: 'JSON API',
    desc: 'Guard JSON.parse against malformed payloads with defensive fallback helpers.',
  },
  {
    id: 'bm-3',
    title: 'Tab-Isolated Checkout',
    tag: 'E-Commerce',
    api: 'sessionStorage',
    desc: 'Keep multi-tab shopping carts or checkout steps independent per browser tab.',
  },
  {
    id: 'bm-4',
    title: 'Autosaving Draft Forms',
    tag: 'UX Pattern',
    api: 'localStorage',
    desc: 'Preserve long-form user input across accidental reloads and network drops.',
  },
  {
    id: 'bm-5',
    title: 'Storage Quota Guardrails',
    tag: 'Resilience',
    api: 'try / catch',
    desc: 'Handle QuotaExceededError and private-browsing SecurityError gracefully.',
  },
  {
    id: 'bm-6',
    title: 'Key Namespacing Guide',
    tag: 'Convention',
    api: 'localStorage',
    desc: 'Prefix keys with app and feature scopes to avoid collisions on shared origins.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is localStorage?',
    answerParts: [
      { type: 'code', content: 'localStorage' },
      {
        type: 'text',
        content:
          " is a synchronous Web Storage API that lets web applications store key-value string pairs in the user's browser with no automatic expiration date. Data remains available across page reloads and browser restarts for the same origin.",
      },
    ],
  },
  {
    id: 'faq-2',
    question: 'What is sessionStorage?',
    answerParts: [
      { type: 'code', content: 'sessionStorage' },
      { type: 'text', content: ' provides the same key-value API as ' },
      { type: 'code', content: 'localStorage' },
      {
        type: 'text',
        content:
          ', but scopes the stored data to a single browser tab or window session. Opening the same site in a new tab creates an isolated sessionStorage instance.',
      },
    ],
  },
  {
    id: 'faq-3',
    question: 'What happens when a browser tab closes?',
    answerParts: [
      { type: 'text', content: 'When a tab closes, all data in ' },
      { type: 'code', content: 'sessionStorage' },
      {
        type: 'text',
        content: ' for that tab is immediately cleared by the browser. By contrast, all keys stored in ',
      },
      { type: 'code', content: 'localStorage' },
      { type: 'text', content: ' remain intact on disk.' },
    ],
  },
  {
    id: 'faq-4',
    question: 'How do you store JavaScript objects?',
    answerParts: [
      { type: 'text', content: 'Because Web Storage only stores strings, serialize objects with ' },
      { type: 'code', content: 'JSON.stringify(obj)' },
      { type: 'text', content: ' before calling ' },
      { type: 'code', content: 'setItem()' },
      { type: 'text', content: ', and wrap ' },
      { type: 'code', content: 'JSON.parse(raw)' },
      { type: 'text', content: ' in a ' },
      { type: 'code', content: 'try/catch' },
      { type: 'text', content: ' block when reading values back.' },
    ],
  },
  {
    id: 'faq-5',
    question: 'Is browser storage permanent?',
    answerParts: [
      { type: 'text', content: 'No. While ' },
      { type: 'code', content: 'localStorage' },
      {
        type: 'text',
        content:
          ' has no built-in expiration, users can clear site data at any time, private/incognito sessions wipe storage on exit, and browsers may evict origin data under storage pressure. Never treat browser storage as a replacement for a server database.',
      },
    ],
  },
];
