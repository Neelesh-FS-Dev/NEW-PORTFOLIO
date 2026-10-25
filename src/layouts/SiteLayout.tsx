import { Outlet, useLocation } from 'react-router';
import { useAnimations } from '../hooks/useAnimations';
import { useInteractions } from '../hooks/useInteractions';
import { useLegacyLinks } from '../hooks/useLegacyLinks';
import { usePageSetup } from '../hooks/usePageSetup';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

export function SiteLayout() {
  const { pathname } = useLocation();
  const lenisRef = useSmoothScroll();
  usePageSetup(pathname, lenisRef);
  useAnimations(pathname);
  useInteractions(pathname);
  useLegacyLinks();

  return <Outlet />;
}
