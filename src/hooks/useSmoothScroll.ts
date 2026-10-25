import { useEffect, useRef, type RefObject } from 'react';
import Lenis from 'lenis';

// Starts Lenis smooth scrolling for the app and wires the data-lenis-* toggle buttons.
export function useSmoothScroll(): RefObject<Lenis | null> {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 0.7,
      gestureOrientation: 'vertical',
    });
    lenisRef.current = lenis;

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const el = target?.closest<HTMLElement>('[data-lenis-start], [data-lenis-stop], [data-lenis-toggle]');
      if (!el) return;

      if (el.hasAttribute('data-lenis-start')) {
        lenis.start();
      } else if (el.hasAttribute('data-lenis-stop')) {
        lenis.stop();
      } else {
        el.classList.toggle('stop-scroll');
        if (el.classList.contains('stop-scroll')) lenis.stop();
        else lenis.start();
      }
    };
    document.addEventListener('click', onClick);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('click', onClick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}
