const INTERVAL_MS = 3000;
const SLIDE_MS = 500;

// Cycles through `.w-slider` containers: one slide visible, dots to jump, autoplay in between.
export function initSliders(): () => void {
  const cleanups: Array<() => void> = [];

  document.querySelectorAll<HTMLElement>('.w-slider').forEach(slider => {
    const slides = Array.from(slider.querySelectorAll<HTMLElement>(':scope > .w-slider-mask > .w-slide'));
    const nav = slider.querySelector<HTMLElement>(':scope > .w-slider-nav');
    if (slides.length < 2) return;

    // Every slide sits in one grid cell, so the mask takes the height of the tallest slide.
    // The mask keeps the original's overflow: visible, so neighbouring slides show beside the active one.
    const mask = slider.querySelector<HTMLElement>(':scope > .w-slider-mask');
    if (mask) mask.style.display = 'grid';
    slides.forEach(slide => {
      slide.style.gridArea = '1 / 1';
      slide.style.position = 'relative';
      slide.style.inset = 'auto';
      slide.style.whiteSpace = 'normal';
      slide.style.transition = `transform ${SLIDE_MS}ms ease`;
    });

    let active = 0;
    const dots = slides.map((_slide, index) => {
      const dot = document.createElement('div');
      dot.className = 'w-slider-dot';
      dot.setAttribute('role', 'button');
      dot.setAttribute('aria-label', `Show testimonial ${index + 1}`);
      dot.addEventListener('click', () => show(index));
      nav?.appendChild(dot);
      return dot;
    });

    // Step is one slide plus its right margin, as the original lays slides out.
    const step = () => {
      const margin = parseFloat(getComputedStyle(slides[0]).marginRight) || 0;
      return slides[0].offsetWidth + margin;
    };

    const show = (index: number) => {
      active = (index + slides.length) % slides.length;
      const distance = step();
      slides.forEach((slide, i) => {
        slide.style.transform = `translateX(${(i - active) * distance}px)`;
      });
      dots.forEach((dot, i) => dot.classList.toggle('w-active', i === active));
    };

    show(0);
    const timer = window.setInterval(() => show(active + 1), INTERVAL_MS);
    cleanups.push(() => {
      window.clearInterval(timer);
      dots.forEach(dot => dot.remove());
    });
  });

  return () => cleanups.forEach(cleanup => cleanup());
}
