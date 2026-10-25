import { useEffect } from 'react';
import { useNavigate } from 'react-router';

// Legacy file name to route, for the names that don't match their route's path.
const LEGACY_ROUTES: Record<string, string> = {
  home: '/',
  services: '/service',
  'contact-me': '/contact',
  'spectrum-studio': '/projects/spectrum-studio',
};

// shortcut: the Webflow export links to *.html files, so clicks on them are routed here. Convert each link to <Link> when its page is touched.
export function useLegacyLinks(): void {
  const navigate = useNavigate();

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href$=".html"]');
      if (!anchor || anchor.target || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const name = anchor.getAttribute('href')!.replace(/\.html$/, '');
      event.preventDefault();
      navigate(LEGACY_ROUTES[name] ?? `/${name}`);
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);
}
