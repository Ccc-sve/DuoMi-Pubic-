import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Scroll the window to the top on every route change. */
export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    try {
      window.scrollTo(0, 0);
    } catch {
      // Scroll is a nicety; ignore environments without it.
    }
  }, [pathname]);
  return null;
}

/**
 * HashRouter reserves the URL hash for routing, so in-page anchors cannot
 * use "#section". Instead, links pass `state: { scrollTo: 'id' }` and this
 * hook performs the scroll after navigation.
 */
export function useScrollToSection() {
  const location = useLocation();
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (!target) return;
    const id = window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(id);
  }, [location]);
}

/** Props for a <Link>/<NavLink> that should scroll to a section after routing. */
export function sectionLink(path: string, id: string): { to: string; state: { scrollTo: string } } {
  return { to: path, state: { scrollTo: id } };
}
