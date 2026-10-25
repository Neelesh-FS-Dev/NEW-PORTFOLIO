import lottie, { type AnimationItem } from 'lottie-web';

const HAMBURGER_JSON = '/assets/6867da405ce03308c592716a_Hamburger-White.json';

// Opens and closes the mobile menu from the hamburger button. The button's Lottie animation plays forward to open and back to close.
export function initNav(): () => void {
  const button = document.querySelector<HTMLElement>('.hamburger-menu-wrapper');
  const menu = document.querySelector<HTMLElement>('.navbar-links-wraper');
  const icon = button?.querySelector<HTMLElement>('.hamburger-menu-icon');
  if (!button || !menu || !icon) return () => {};

  const animation: AnimationItem = lottie.loadAnimation({
    container: icon,
    renderer: 'svg',
    loop: false,
    autoplay: true,
    path: HAMBURGER_JSON,
  });

  const toggle = () => {
    const open = !button.classList.contains('w--open');
    button.classList.toggle('w--open', open);
    menu.classList.toggle('is-open', open);
    // Animate the menu height: from 0 to its content height when opening, and back to 0 when closing.
    menu.style.transition = 'height 400ms ease';
    menu.style.height = open ? `${menu.scrollHeight}px` : '0px';
    button.setAttribute('aria-expanded', String(open));
    animation.setDirection(open ? 1 : -1);
    animation.play();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle();
    }
  };

  button.addEventListener('click', toggle);
  button.addEventListener('keydown', onKeyDown);
  return () => {
    button.removeEventListener('click', toggle);
    button.removeEventListener('keydown', onKeyDown);
    animation.destroy();
  };
}
