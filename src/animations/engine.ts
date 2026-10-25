import { hoverOverlay, parallax, reveals, scrollScale, type RevealVariant } from './config';

const OFFSET_PX = 30;
const BLUR_PX = 5;
const SLIDE_MS = 500;
const SLIDE_DELAY_MS = 300;
const EASE_OUT_CUBIC = 'cubic-bezier(0.215, 0.61, 0.355, 1)';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

function resolve<T extends Element = HTMLElement>(selector: string): T[] {
  return Array.from(document.querySelectorAll<T>(selector));
}

function offsetFor(variant: RevealVariant): string {
  if (variant === 'left') return `translateX(-${OFFSET_PX}px)`;
  if (variant === 'right') return `translateX(${OFFSET_PX}px)`;
  return `translateY(${OFFSET_PX}px)`;
}

// Puts an element in its hidden start state without animating to it.
function hide(el: HTMLElement, variant: RevealVariant) {
  el.style.transition = 'none';
  el.style.opacity = '0';
  el.style.filter = `blur(${BLUR_PX}px)`;
  el.style.transform = offsetFor(variant);
}

function reveal(el: HTMLElement) {
  el.style.transition = [
    `opacity ${SLIDE_MS}ms ease ${SLIDE_DELAY_MS}ms`,
    `filter ${SLIDE_MS}ms ease ${SLIDE_DELAY_MS}ms`,
    `transform ${SLIDE_MS}ms ease ${SLIDE_DELAY_MS}ms`,
  ].join(', ');
  el.style.opacity = '1';
  el.style.filter = 'blur(0px)';
  el.style.transform = 'none';
}

// Slides reveal elements in as they enter the viewport. Returns a cleanup function.
function initReveals(): () => void {
  if (reducedMotion()) return () => {};

  const rules = new Map<HTMLElement, { variant: RevealVariant; exit?: RevealVariant }>();
  for (const rule of reveals) {
    resolve<HTMLElement>(rule.selector).forEach(el => rules.set(el, { variant: rule.variant, exit: rule.exit }));
  }
  resolve<HTMLElement>('[data-reveal]').forEach(el => {
    if (!rules.has(el)) rules.set(el, { variant: el.dataset.reveal as RevealVariant });
  });

  rules.forEach((rule, el) => hide(el, rule.variant));

  const played = new Set<HTMLElement>();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const el = entry.target as HTMLElement;
      const rule = rules.get(el);
      if (!rule) continue;

      if (entry.isIntersecting && !played.has(el)) {
        played.add(el);
        // Reset to the entry side first, so a replay starts from there.
        hide(el, rule.variant);
        void el.offsetWidth;
        reveal(el);
        if (!rule.exit) observer.unobserve(el);
      } else if (!entry.isIntersecting && played.has(el) && rule.exit) {
        played.delete(el);
        hide(el, rule.exit);
      }
    }
  });

  rules.forEach((_rule, el) => observer.observe(el));
  return () => observer.disconnect();
}

// Scales the overlay in on hover and out on leave.
function initHoverOverlay(): () => void {
  const cleanups: Array<() => void> = [];

  document.querySelectorAll<HTMLElement>(hoverOverlay.trigger).forEach(wrap => {
    const overlays = Array.from(wrap.querySelectorAll<HTMLElement>(hoverOverlay.target));
    const setScale = (value: number, animate: boolean) => {
      overlays.forEach(el => {
        el.style.transition = animate ? `scale ${SLIDE_MS}ms ${EASE_OUT_CUBIC}` : 'none';
        el.style.setProperty('scale', String(value));
      });
    };

    const onEnter = () => {
      setScale(0, false);
      // Force a reflow so the 0 scale is the starting point of the transition.
      void wrap.offsetWidth;
      setScale(1, true);
    };
    const onLeave = () => setScale(0, true);

    wrap.addEventListener('mouseenter', onEnter);
    wrap.addEventListener('mouseleave', onLeave);
    cleanups.push(() => {
      wrap.removeEventListener('mouseenter', onEnter);
      wrap.removeEventListener('mouseleave', onLeave);
    });
  });

  return () => cleanups.forEach(cleanup => cleanup());
}

// Moves the overlay with the mouse, easing toward the target every frame.
function initParallax(): () => void {
  const targets: Array<{ el: HTMLElement; x: number; y: number; targetX: number; targetY: number }> = [];
  const wraps: HTMLElement[] = Array.from(document.querySelectorAll<HTMLElement>(parallax.trigger));
  const cleanups: Array<() => void> = [];

  wraps.forEach(wrap => {
    const els = Array.from(wrap.querySelectorAll<HTMLElement>(parallax.target));
    const entries = els.map(el => ({ el, x: 0, y: 0, targetX: 0, targetY: 0 }));
    targets.push(...entries);

    const onMove = (event: MouseEvent) => {
      const rect = wrap.getBoundingClientRect();
      const px = clamp((event.clientX - rect.left) / rect.width);
      const py = clamp((event.clientY - rect.top) / rect.height);
      entries.forEach(entry => {
        entry.targetX = parallax.x.min + (parallax.x.max - parallax.x.min) * px;
        entry.targetY = parallax.y.min + (parallax.y.max - parallax.y.min) * py;
      });
    };
    const onLeave = () => entries.forEach(entry => {
      entry.targetX = 0;
      entry.targetY = 0;
    });

    wrap.addEventListener('mousemove', onMove);
    wrap.addEventListener('mouseleave', onLeave);
    cleanups.push(() => {
      wrap.removeEventListener('mousemove', onMove);
      wrap.removeEventListener('mouseleave', onLeave);
    });
  });

  if (targets.length === 0) return () => cleanups.forEach(cleanup => cleanup());

  let frame = 0;
  const tick = () => {
    for (const entry of targets) {
      entry.x += (entry.targetX - entry.x) * parallax.smoothing;
      entry.y += (entry.targetY - entry.y) * parallax.smoothing;
      entry.el.style.setProperty('translate', `${entry.x}% ${entry.y}%`);
    }
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(frame);
    cleanups.forEach(cleanup => cleanup());
  };
}

// Scales project cards in as the project list moves through the viewport.
function initScrollScale(): () => void {
  const trigger = resolve(scrollScale.trigger)[0];
  if (!trigger) return () => {};

  const cards = scrollScale.cards.map(card => ({ ...card, els: resolve(card.selector) }));

  const update = () => {
    const rect = trigger.getBoundingClientRect();
    const viewport = window.innerHeight;
    const progress = clamp(((viewport - rect.top) / (viewport + rect.height)) * 100, 0, 100);

    for (const card of cards) {
      const scale = clamp((progress - card.from) / (card.to - card.from));
      card.els.forEach(el => el.style.setProperty('scale', String(scale)));
    }
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  return () => {
    window.removeEventListener('scroll', update);
    window.removeEventListener('resize', update);
  };
}

// Starts every page animation. Returns a cleanup function.
export function initAnimations(): () => void {
  const cleanups = [initReveals(), initHoverOverlay(), initParallax(), initScrollScale()];
  return () => cleanups.forEach(cleanup => cleanup());
}
