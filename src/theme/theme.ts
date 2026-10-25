// Design tokens. Keep in sync with the CSS custom properties in ../styles/theme.css.
export const theme = {
  colors: {
    bodyBg: '#010005',
    primary: '#0047ff',
    text: '#ffffff',
    paragraph: '#ffffff99',
    stroke: '#ffffff1f',
    frameBg: '#ffffff14',
  },
  fonts: {
    title: '"Libre Caslon Display", serif',
    secondary: '"Instrument Serif", serif',
    paragraph: 'Inter, sans-serif',
  },
  breakpoints: {
    tablet: 991,
    mobile: 767,
    small: 479,
  },
} as const;

export type Theme = typeof theme;
