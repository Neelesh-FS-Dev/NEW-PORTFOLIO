// Hover and scroll animations, taken from the interaction data of the original site.

export type RevealVariant = 'left' | 'right' | 'bottom';

// Elements that slide in once when they enter the viewport. Markup can also carry data-reveal="…".
// `exit` replays the reveal from that side when the element leaves the viewport.
export const reveals: Array<{ selector: string; variant: RevealVariant; exit?: RevealVariant }> = [
  { selector: '.banner-content-left-wrap', variant: 'left', exit: 'right' },
  { selector: '.banner-content-right-wrap', variant: 'right' },
  { selector: '.about-title-wrapper', variant: 'bottom' },
  { selector: '.section-title-wrapper', variant: 'bottom' },
  { selector: '.project-collection-wrap', variant: 'bottom' },
  { selector: '.testimonial-title-wrapper', variant: 'bottom' },
  { selector: '.contact-us-contents', variant: 'bottom' },
  { selector: '.about-me-title-wrap', variant: 'left' },
  { selector: '.single-experience-wrap', variant: 'bottom' },
  { selector: '.single-faq-wrapper', variant: 'bottom' },
  { selector: '.single-services-wrap', variant: 'bottom' },
  { selector: '.single-project-wrap', variant: 'bottom' },
  { selector: '.single-blog-post-wrap', variant: 'bottom' },
  { selector: '.single-service-wrap', variant: 'bottom' },
  { selector: '.inner-banner-title-wrap', variant: 'bottom' },
  { selector: '.contact-us-wrapper', variant: 'bottom' },
  { selector: '.single-sg-wrap', variant: 'bottom' },
  { selector: '.single-license-wrap', variant: 'bottom' },
  { selector: '.single-changelog-wrap', variant: 'bottom' },
  { selector: '.blog-single-title-wrapper', variant: 'bottom' },
  { selector: '.blog-single-details-wrap', variant: 'bottom' },
  { selector: '.blog-single-image-wrap', variant: 'bottom' },
  { selector: '.project-single-details-content', variant: 'bottom' },
  { selector: '.project-single-image-wrap', variant: 'bottom' },
  { selector: '.footer-contents-wrap', variant: 'bottom' },
  { selector: '.single-footer-links-row', variant: 'bottom' },
];


// Hovering `.work-image-wrap` scales its overlay in and out.
export const hoverOverlay = { trigger: '.work-image-wrap', target: '.work-image-overlay' } as const;

// Mouse parallax on the work image overlay, as a percentage of its size.
export const parallax = {
  trigger: '.work-image-wrap',
  target: '.work-image-overlay',
  x: { min: -80, max: 80 },
  y: { min: -60, max: 60 },
  smoothing: 0.1,
} as const;

// Project cards scale in as the project list scrolls; progress is a percentage of the section.
export const scrollScale = {
  trigger: '.project-collection-wrap',
  cards: [
    { selector: '.project-collection-wrap._01', from: 10, to: 23 },
    { selector: '.project-collection-wrap._02', from: 15, to: 23 },
    { selector: '.project-collection-wrap._03', from: 24, to: 36 },
    { selector: '.project-collection-wrap._04', from: 42, to: 56 },
    { selector: '.project-collection-wrap._05', from: 65, to: 75 },
    { selector: '.project-collection-wrap._06', from: 65, to: 80 },
  ],
} as const;
