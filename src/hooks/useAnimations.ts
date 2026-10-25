import { useLayoutEffect } from 'react';
import { initAnimations } from '../animations/engine';

// Re-runs on every route change, after the new page is in the DOM and before paint.
export function useAnimations(pathname: string): void {
  useLayoutEffect(() => (pathname === '/' ? undefined : initAnimations()), [pathname]);
}
