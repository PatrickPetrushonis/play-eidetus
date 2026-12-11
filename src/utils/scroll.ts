import type { MouseEvent } from 'react';

// Click handler for in-page links: scrolls to the target, which keeps the
// header clear through its scroll-margin-top; a link that names a page
// (contains "/") navigates to it instead. Smooth scrolling is skipped when the
// operating system asks for reduced motion; the stylesheet's reduced-motion
// rule does not cover scrolling.
export const scrollToAnchor = (e: MouseEvent<HTMLAnchorElement>, closeNav: () => void) => {
  e.preventDefault();

  const href = e.currentTarget.getAttribute('href') ?? '';

  if (href.split('/').length > 1) {
    window.location.href = href;
    return;
  }

  closeNav();

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelector(href)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
};
