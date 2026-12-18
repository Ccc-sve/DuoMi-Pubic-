import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
  try {
    window.localStorage.clear();
  } catch {
    // Storage may be unavailable — nothing to clear.
  }
});

// jsdom does not implement matchMedia; provide a no-op stub for safety.
if (typeof window !== 'undefined' && !window.matchMedia) {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => undefined,
    removeListener: () => undefined,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
}

// jsdom logs "Not implemented" noise for scrolling; stub both scroll APIs.
if (typeof window !== 'undefined') {
  try {
    window.scrollTo = () => undefined;
    Element.prototype.scrollIntoView = () => undefined;
  } catch {
    // Some environments make these read-only — the noise is harmless anyway.
  }
}
