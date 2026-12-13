import type { FooterSocial } from '../components/Footer';

// Footer text. The two lines are separated by a line break on narrow screens
// and by a space on wide screens.
export const FOOTER_LINE_ONE = 'Copyright © Expletive Studios.';
export const FOOTER_LINE_TWO = 'All rights reserved.';

// Lines shown above the signature, one per line. An empty list shows none.
export const FOOTER_NOTES: readonly string[] = [];

// Social links shown as icons above the notes. Each has a label, an href and an icon
// ('facebook', 'instagram', 'linkedin', 'reddit', 'twitter' or 'youtube'). An empty list shows none.
//   { label: 'Instagram', href: 'https://www.instagram.com/name/', icon: 'instagram' }
export const FOOTER_SOCIAL: readonly FooterSocial[] = [
  { label: 'Facebook', href: 'https://www.facebook.com/eidetus', icon: 'facebook' },
  { label: 'Instagram', href: 'https://www.instagram.com/eidetus/', icon: 'instagram' },
  { label: 'Twitter', href: 'https://twitter.com/eidetus', icon: 'twitter' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCfYoz2i0xDxTJ7hoYtRK5Tw', icon: 'youtube' },
  { label: 'Reddit', href: 'https://www.reddit.com/r/Eidetus/', icon: 'reddit' },
];

// The box of the footer the page reserves below its content: 'border' is the footer's whole height,
// with its padding and border; 'content' leaves them out, so the footer overlaps the end of the page
// by its padding and border.
export const FOOTER_RESERVE: 'border' | 'content' = 'border';
