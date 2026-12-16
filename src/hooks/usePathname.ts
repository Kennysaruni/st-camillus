import { useEffect, useState } from 'react';

export function usePathname(): string {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return pathname;
}

/**
 * Intercepts internal same-origin link clicks for client-side routing
 * and resets scroll position on navigation.
 */
export function useClientNavigation(): void {
  useEffect(() => {
    const onPopState = () => window.scrollTo(0, 0);

    const onDocumentClick = (event: MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as HTMLElement | null)?.closest('a');
      if (!anchor || !anchor.href || anchor.target === '_blank') return;

      try {
        const url = new URL(anchor.href);
        if (url.origin !== window.location.origin) return;

        event.preventDefault();
        window.history.pushState({}, '', url.pathname + url.search + url.hash);
        window.dispatchEvent(new PopStateEvent('popstate'));
      } catch {
        // Ignore non-standard href schemes (e.g. mailto:, tel:)
      }
    };

    window.addEventListener('popstate', onPopState);
    document.addEventListener('click', onDocumentClick);

    return () => {
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('click', onDocumentClick);
    };
  }, []);
}
