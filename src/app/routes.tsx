import type { ComponentType } from 'react';
import AboutMe from '../pages/AboutMe';
import Blogs from '../pages/Blogs';
import ContactMe from '../pages/ContactMe';
import Home from '../pages/Home';
import Projects from '../pages/Projects';
import Services from '../pages/Services';
import SpectrumStudio from '../pages/SpectrumStudio';
import UiUxTrends from '../pages/UiUxTrends';

export interface PageRoute {
  path: string;
  title: string;
  Component: ComponentType;
}

export const pages: PageRoute[] = [
  { path: '/', title: 'Apnar', Component: Home },
  { path: '/about-me', title: 'About Me - Apnar', Component: AboutMe },
  { path: '/service', title: 'Services - Apnar', Component: Services },
  { path: '/projects', title: 'Projects - Apnar', Component: Projects },
  { path: '/blogs', title: 'Blog - Apnar', Component: Blogs },
  { path: '/contact', title: 'Contact Me - Apnar', Component: ContactMe },
  { path: '/projects/spectrum-studio', title: 'Spectrum Studio', Component: SpectrumStudio },
  { path: '/blogs/ui-ux-trends-that-will-shape-the-future', title: 'UI/UX Trends That Will Shape the Future.', Component: UiUxTrends },
];
