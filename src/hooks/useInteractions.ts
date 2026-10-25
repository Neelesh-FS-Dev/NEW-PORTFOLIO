import { useLayoutEffect } from 'react';
import { initForms } from '../interactions/forms';
import { initNav } from '../interactions/nav';
import { initSliders } from '../interactions/slider';

// Click, keyboard and form behavior for the current page. Re-runs on every route change.
export function useInteractions(pathname: string): void {
  useLayoutEffect(() => {
    if (pathname === '/') return undefined;
    const cleanups = [initNav(), initSliders(), initForms()];
    return () => cleanups.forEach(cleanup => cleanup());
  }, [pathname]);
}
