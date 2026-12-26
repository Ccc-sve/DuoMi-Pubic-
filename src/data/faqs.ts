import type { FaqItem } from '../types';

/**
 * Support-page FAQ ids. Questions, answers and categories are translated via
 * the i18n dictionaries (`faq.<id>.q`, `faq.<id>.a`).
 */
export const FAQ_IDS: FaqItem[] = [
  { id: 'what-is-duomi' },
  { id: 'first-setup' },
  { id: 'connect-app' },
  { id: 'which-model' },
  { id: 'wifi' },
  { id: 'obstacles' },
  { id: 'filter-care' },
  { id: 'spare-parts' },
  { id: 'delivery' },
  { id: 'payment' },
  { id: 'warranty' },
  { id: 'how-often' },
];
