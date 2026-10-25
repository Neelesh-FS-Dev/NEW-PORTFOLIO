import { useEffect, type RefObject } from 'react';
import type Lenis from 'lenis';
import { animateCounters } from '../lib/counters';
import { pages } from '../app/routes';

// Per-page setup: document title, counters, scroll reset.
export function usePageSetup(pathname: string, lenisRef: RefObject<Lenis | null>): void {
  useEffect(() => {
    const page = pages.find(p => p.path === pathname);
    document.title = page?.title ?? 'Page not found';
    lenisRef.current?.scrollTo(0, { immediate: true });

    const stopCounters = animateCounters();

    return stopCounters;
  }, [pathname, lenisRef]);
}
