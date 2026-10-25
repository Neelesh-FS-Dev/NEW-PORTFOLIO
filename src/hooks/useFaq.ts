import { useEffect } from 'react';

// Opens one FAQ answer at a time. Clicking a question or its plus/minus icon toggles that item.
export function useFaq(): void {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const trigger = target?.closest<HTMLElement>('.single-faq-wrapper .faq-questions-wrap, .single-faq-wrapper .faq-icon-wrapper');
      if (!trigger) return;

      const item = trigger.closest<HTMLElement>('.single-faq-wrapper')!;
      const open = !item.classList.contains('is-open');
      item.parentElement?.querySelectorAll('.single-faq-wrapper.is-open').forEach(other => other.classList.remove('is-open'));
      item.classList.toggle('is-open', open);
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}
