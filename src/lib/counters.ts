import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Counts up every `.counter` element when it scrolls into view. Returns a cleanup function.
export function animateCounters(): () => void {
  const ctx = gsap.context(() => {
    document.querySelectorAll<HTMLElement>('.counter').forEach(counter => {
      const finalText = counter.textContent.trim();
      const endValue = parseFloat(finalText.replace(/[^0-9.-]/g, ''));
      const suffix = finalText.replace(/[0-9.-]/g, '');
      const decimals = finalText.includes('.') ? 1 : 0;
      const state = { value: 0 };

      counter.textContent = '0' + suffix;

      gsap.to(state, {
        value: endValue,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: { trigger: counter, start: 'top 80%', once: true },
        onUpdate: () => {
          counter.textContent = state.value.toFixed(decimals) + suffix;
        },
      });
    });
  });

  return () => ctx.revert();
}
