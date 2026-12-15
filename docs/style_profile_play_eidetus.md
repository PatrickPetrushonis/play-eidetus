# Style profile: play-eidetus

Profile for `scss_style_guide.md` (§16). It holds every fact specific to play-eidetus (Vite, React 19 TSX). A rule in the core guide refers here; the core names no file, class, or value of this site. `scripts/check_styles.py --profile <this file>` reads the tables below and compares them to the code (15.7).

*Last reviewed: 2026-12-03. Stack: Vite with Dart Sass (the `sass` package; installing it is enough for `.scss`, no Vite plugin: [Vite docs](https://vite.dev/guide/features)), module system (`@use`, `@forward`, `sass:map`, `sass:color`), loaded through `src/styles/main.scss`, imported by `src/main.tsx`. Markup is React 19 TSX and `index.html`. Built-in modules load only with `@use`, and only Dart Sass supports that ([Sass docs](https://sass-lang.com/documentation//modules/math)).*

---

## 0.13 Code outside the styles

Behavior of these is Unknown until read (0.13): `utils/*`, `hooks/*`.

## 0.18 Layout audit

Routes `layout_audit.py` opens, at 375px, 768px, 1024px, 1280px and at each `$…-screen` value and one pixel less. It also opens every route a link reaches.

| Route | Note |
|---|---|
| `/` | Home page |

## 0.18 Layout audit exceptions

Intended, approved differences from the original build. A row ending in `@LOW-HIGH` covers only those widths, inclusive.

| Item | Reason |
|---|---|
| `body a "Watch Trailer" { * }` | `ModalButton` renders a `<button type="button" className="button">`; the original rendered an `<a>`. The audit lists the button as ADDED and does not compare its box. |
| `body a "Lose your mind to Eidetus!" { * }` | As above. |
| `#fixed-top { bottom } @0-767` | `.header` is `position: fixed` at every width. The original was `position: absolute` below `$small-screen` and scrolled away (`useHeaderScroll`, removed by the migration). The fixed bar is intended. |
| `#header { rows } @0-767` | As above. |
| `body p "Before joining a match, you'll select on" { box } @375-375` | Accepted baseline, cause not isolated: grid text is 1px narrower so two paragraphs wrap one line longer; the band holding the grids is 13-15px taller (95px at 767) and the content below shifts with it. |
| `body p "Before joining a match, you'll select on" #2 { box } @375-375` | Accepted baseline, cause not isolated: grid text is 1px narrower so two paragraphs wrap one line longer; the band holding the grids is 13-15px taller (95px at 767) and the content below shifts with it. |
| `body p "As you play, you'll unlock additional sk" { box } @375-375` | Accepted baseline, cause not isolated: grid text is 1px narrower so two paragraphs wrap one line longer; the band holding the grids is 13-15px taller (95px at 767) and the content below shifts with it. |
| `body p "There are 6 randomized WOMP spawn locati" { box } @375-479` | Accepted baseline, cause not isolated: grid text is 1px narrower so two paragraphs wrap one line longer; the band holding the grids is 13-15px taller (95px at 767) and the content below shifts with it. |
| `body h2 "A Truly Forgettable Narrative" { box } @375-1366` | Accepted baseline, cause not isolated: grid text is 1px narrower so two paragraphs wrap one line longer; the band holding the grids is 13-15px taller (95px at 767) and the content below shifts with it. |
| `body p "Use the below link to join our growing c" { box } @375-1366` | Accepted baseline, cause not isolated: grid text is 1px narrower so two paragraphs wrap one line longer; the band holding the grids is 13-15px taller (95px at 767) and the content below shifts with it. |
| `body a "Expletive Studios" { box } @375-1366` | Accepted baseline, cause not isolated: grid text is 1px narrower so two paragraphs wrap one line longer; the band holding the grids is 13-15px taller (95px at 767) and the content below shifts with it. |
| `#doc { scrollHeight } @375-767` | Accepted baseline, cause not isolated: grid text is 1px narrower so two paragraphs wrap one line longer; the band holding the grids is 13-15px taller (95px at 767) and the content below shifts with it. |
| `body p "The main objective of Eidetus is to capt" { box } @479-479` | Accepted baseline, cause not isolated: grid text is 1px narrower so two paragraphs wrap one line longer; the band holding the grids is 13-15px taller (95px at 767) and the content below shifts with it. |
| `body p "As you play, you'll unlock additional sk" #2 { box } @479-479` | Accepted baseline, cause not isolated: grid text is 1px narrower so two paragraphs wrap one line longer; the band holding the grids is 13-15px taller (95px at 767) and the content below shifts with it. |
| `bar a "Masteries" { * } @768-1366` | Header converged to the pack (owner, 2026-12-10, D10): the menu is the pack `Nav`; its links take 11px padding and a 24px line height, the primary link 1.2px letter-spacing, and each `li` is 64px tall at y 0. |
| `bar a "How to Play" { * } @768-1366` | Header converged to the pack (owner, 2026-12-10, D10): the menu is the pack `Nav`; its links take 11px padding and a 24px line height, the primary link 1.2px letter-spacing, and each `li` is 64px tall at y 0. |
| `bar a "Story" { * } @768-1366` | Header converged to the pack (owner, 2026-12-10, D10): the menu is the pack `Nav`; its links take 11px padding and a 24px line height, the primary link 1.2px letter-spacing, and each `li` is 64px tall at y 0. |
| `bar a "Join Us" { * } @768-1366` | Header converged to the pack (owner, 2026-12-10, D10): the menu is the pack `Nav`; its links take 11px padding and a 24px line height, the primary link 1.2px letter-spacing, and each `li` is 64px tall at y 0. |
| `bar li "Masteries" { * } @768-1366` | Header converged to the pack (owner, 2026-12-10, D10): the menu is the pack `Nav`; its links take 11px padding and a 24px line height, the primary link 1.2px letter-spacing, and each `li` is 64px tall at y 0. |
| `bar li "How to Play" { * } @768-1366` | Header converged to the pack (owner, 2026-12-10, D10): the menu is the pack `Nav`; its links take 11px padding and a 24px line height, the primary link 1.2px letter-spacing, and each `li` is 64px tall at y 0. |
| `bar li "Story" { * } @768-1366` | Header converged to the pack (owner, 2026-12-10, D10): the menu is the pack `Nav`; its links take 11px padding and a 24px line height, the primary link 1.2px letter-spacing, and each `li` is 64px tall at y 0. |
| `bar li "Join Us" { * } @768-1366` | Header converged to the pack (owner, 2026-12-10, D10): the menu is the pack `Nav`; its links take 11px padding and a 24px line height, the primary link 1.2px letter-spacing, and each `li` is 64px tall at y 0. |
| `body h2 "Remember your power" { box } @768-1366` | The fixed header is 65px (it was 54px from 768px up), so the content below it shifts 10px. |
| `#fixed-top { bottom } @768-1366` | The pack header is 65px at every width (it was 54px from 768px up). |
| `#doc { scrollHeight } @768-1366` | Measured (probe, 2026-12-11), at 1280px: the reserved footer space fell by 34px and the first text starts 17px lower with the fixed header; of the net -5px, a remainder of +12px is not isolated: it is the shift of the accepted baseline rows. Other widths from 768px were not probed. |
| `#doc { bottomSpace } @375-1366` | Measured (probe, 2026-12-11): the original's last audited text was the footer link; the pack footer has none, its signature being a span, so the last audited text now ends 122px above the end of `.content` and the footer (55px, 56px from 768px) follows: 177px at 375px, 178px at 1280px. The reserved footer space fell from 86px to 55px at 375px and from 90px to 56px at 1280px. |
| `body a "Expletive Studios" { * } @375-1366` | The footer link is a static config line in the pack footer (owner, 2026-12-10, D10). |

## 1.1 Layout

```
src/styles/
├── main.scss                 entry: the only file that loads base/ and components/ partials
├── utilities/
│   ├── _index.scss           forwards functions, mixins, variables
│   ├── _variables.scss       every token
│   ├── _functions.scss       color(), theme()
│   ├── _mixins.scss          breakpoint(), lift-on-hover
│   ├── _themes.scss          emits the theme custom properties
│   └── _helpers.scss         single-purpose utility classes
├── base/
│   ├── _app-root.scss        React mount point height
│   ├── _base.scss            element defaults, page shell, focus, reduced motion
│   └── _grid.scss            12-column flex grid
└── components/
    ├── _typography.scss  _buttons.scss  _buttons-tokens.scss  _button-variants.scss
    ├── _header.scss  _header-tokens.scss  _nav.scss  _nav-tokens.scss
    ├── _theme-toggle.scss  _theme-toggle-tokens.scss  _footer.scss  _footer-tokens.scss
    ├── _hero.scss  _bands.scss  _content.scss  _masteries.scss
    └── _carousel.scss  _social.scss  _newsletter.scss  _modal.scss  _not-found.scss
```

## 1.4 Reference site

The reference site is the base site. The `utilities/` and `base/` partials, except those marked below, are copies of its files. Each copy changes only where this repository needs it.

| Partial | Relation to the base site |
|---|---|
| `utilities/_functions`, `_helpers`, `_index`, `_mixins` | identical |
| `utilities/_variables` | differs: palette groups `primary` (tones `base`, `darkest`) and `secondary`; shade and translucent tokens; content, banner and carousel tokens; z-index tokens; no `$prose-*` tokens |
| `utilities/_themes` | identical |
| `base/_base` | identical |
| `base/_app-root` | new here |
| `base/_grid` | identical |
| `components/*` | this repository's own partials |
| `main.scss` | differs: loads this repository's partials |
| `_about`, `_projects`, `_prose` | base site only |

The checker does not compare this table; 1.4.3 covers it.

## 2.2 Token reference

| Group | Tokens |
|---|---|
| Palette | `$color-map`: `primary` (`lightest`, `light`, `mild`, `fill`, `fill-hover`, `mid`, `dark`, `darkest`, `darkest-lighter`, `darkest-darker`), `secondary` (`light`, `light-hover`), `gray` (`light`, `mild`, `mid`, `dark`, `jet`) |
| Site roles | `$site-roles-light`, `$site-roles-dark` (both empty) |
| Translucent tones | `$shadow`, `$scrim`, `$overlay`, `$band-alt`, `$panel`, `$nav-hover` |
| Breakpoints | `$type-screen` 480px, `$small-screen` 768px, `$medium-screen` 1024px, `$large-screen` 1366px, `$nav-screen` 820px |
| Font | `$font-family`: `'Segoe UI'`, `Frutiger`, `'Frutiger Linotype'`, `'Dejavu Sans'`, `'Helvetica Neue'`, `Arial`, `sans-serif` |
| Spacing | `$space-xs` 5.5px, `$space-sm` 11px, `$space-md` 22px, `$space-lg` 44px |
| Fixed-bar geometry | `$header-height` 0, `$header-height-mobile` 65px, `$footer-height` 55px |
| Controls | `$control-size` 38px, `$nav-toggle-size` 28px, `$button-height` 44px |
| Content | `$content-width` 1280px, `$content-width-narrow` 1000px, `$banner-art-width` 1200px, `$banner-art-height` 180px, `$banner-text-width` 350px |
| Motion | `$transition` (`all 0.3s ease-out`), `$carousel-speed` |
| Grid | `$grid-columns` 12, `$grid-gutter` |
| Layering | `$header-container`, `$button-return-top`, `$z-banner-art`, `$z-banner-text`, `$z-banner-footer`, `$z-nav-toggle` (z-index) |

## 2.3 Derived values

`$header-height-mobile` equals the logo button (16px line + 2 × `$space-sm` padding + 2 × 2px border = 42px) + 2 × `$space-sm` margins + the 1px border = 65px, at every width; the slim state (past 100px of scroll, `Header.tsx`) cuts the margins to 6px from `$small-screen` up, a 55px bar. The theme toggle is 42px with `$space-sm` vertical margins, cut to 6px from `$small-screen` up, which gives the same bar. A change to the logo button, the margins or the border updates the matching tokens in the same change.

`$header-height` is 0 because the bar is fixed over the page: `.banner` pads its top by `$header-height-mobile`, and `scroll-margin-top` on `.content__container` keeps the bar clear of an in-page link target.

The footer height reserved below the content is measured at runtime by `useElementHeight` in `Layout.tsx` and written as a stylesheet rule (§12.1); `$footer-height` is the shared shell's fallback before the first measurement. `$carousel-speed` equals `SPEED_MS` in `Carousel.tsx`; the autoplay delay (`AUTOPLAY_MS`) mirrors no CSS value.

## 3.1 Brand elements

`color()` applies to `.header-container`, `.footer-container`, `.banner__overlay`, `.banner__full-width--alt`, `.banner__full-width--video-footer`, `.banner__content`, `.tingle-modal-box`, anything inside them, and the brand fills `.button` and `.newsletter__input`. `.banner__full-width--alt`, `.banner__full-width--video-footer`, `.banner__content` and `.tingle-modal-box` are dark in both themes: each takes the dark roles with `@include theme-dark`.

Text shadow: `.banner__text` keeps the `1px 1px` shadow the original `.banner__inner` had from `$small-screen` up, in `gray` `jet` where the original was black (guide 9.1.4); `components/_masteries.scss` holds it.

## 3.2 Roles

| Role | Purpose | Light | Dark |
|---|---|---|---|
| `surface` | Page background | gray-light `#f0f2f3` | gray-jet `#21262b` |
| `text` | Body text | gray-jet `#21262b` | gray-light `#f0f2f3` |
| `text-muted` | Secondary text | gray-mid `#5a6877` | gray-mild `#a9b2bc` |
| `link` | Link text | primary-mild `#2a5f8f` | primary-light `#f0f2f3` |
| `focus` | Focus outline | primary-mild `#2a5f8f` | primary-light `#f0f2f3` |
| `border` | Structural lines | gray-mid `#5a6877` | gray-mid `#5a6877` |
| `border-subtle` | Dividers, band borders | gray-mild `#a9b2bc` | gray-dark `#434c56` |
| `border-strong` | Borders that signal state | gray-mid `#5a6877` | gray-mild `#a9b2bc` |
| `fill-strong` | Solid fills | gray-jet `#21262b` | gray-mid `#5a6877` |

## 3.4 Theme mechanics

An inline script in `index.html`'s `<head>` sets `data-theme` before first paint. The toggle is a component behind one flag: `THEME_TOGGLE` in `utils/theme.config.ts` (and `TOGGLE` in the `index.html` script) is `false`, so the site shows only in `DEFAULT_THEME` (`dark`, the site's original colors) and `Header.tsx` does not render `ThemeToggle.tsx`. With the flag `true` the component flips `data-theme` through `utils/theme.ts`, saves the choice, and follows the operating system until a choice is saved. `index.html` hard-codes the flag and default that `utils/theme.config.ts` holds, and the `localStorage` key (`theme`) that `utils/theme.ts` holds.

## 3.5 Contrast

**3.5.1** Each role meets its threshold against `surface` in both themes:

| Role | Required | Light | Dark |
|---|---|---|---|
| `text`, `text-muted`, `link` | 4.5 | 13.58, 5.08, 5.97 | 13.58, 7.10, 13.58 |
| `focus`, `border-strong`, `fill-strong` | 3 | 5.97, 5.08, 13.58 | 13.58, 7.10, **2.67** |
| `border`, `border-subtle` | none (structural) | 5.08, 1.91 | 2.67, 1.75 |

The site's colors are its original colors (3.6) except the gray tones, which are the gray palette the sites share (owner, 2026-12-14); these ratios are measured, not fitted. Off-white (`#f0f2f3`) on the button red `#c63837` is 4.65:1 and on its hover `#cd4b4a` 3.98:1; on the header and footer gradients 16.20:1 at `#0a171e` and 7.42:1 at `#22536c`; on the modal box `#235570` 7.18:1, and on the masteries fill `#314f71` 7.52:1 (the panel is that color at 0.6 over the page). Text over band art, over the alt band (`$band-alt`) and over the page image is read against translucent fills the checker does not resolve, so that contrast is a visual review. The `.banner` text and the newsletter input text are `#21262b`, the remap of `#393939`; they sit on off-white or on art, as in the original.

Exempt role: dark `fill-strong` (2.19:1 against `surface`), listed in §15.9. No rule uses `fill-strong`.

## 3.6 Color audit exceptions

Each row is a selector the original wrote that the new stylesheet names differently; the colors are unchanged and sit on the replacement rule. A row that names an owner decision records an approved color change.

| Selector and property | Reason |
|---|---|
| `#mce-EMAIL { color }` | The newsletter input is `.newsletter__input`; it keeps `#21262b` (`gray` `jet`, the remap of `#393939`). |
| `.header .nav__menu li a:not(.button):hover { background }` | Now `.nav__menu .button:not(.button--primary):hover`, `$nav-hover` (`#a9b2bc` at 0.5, the remap of `#c1c0c1`); the primary `.button` in the nav keeps its own hover. |
| `input[type=button] { * }` | The site's buttons are `.button` (`button`, `input[type=submit]`); `.button` holds the same colors. |
| `input[type=button]:hover { * }` | As above, for the hover. |
| `input[type=button].button__nav--primary { * }` | As above; `.button.button__nav--primary` holds the same colors. |
| `input[type=button].button__nav--primary:hover { * }` | As above, for the hover. |
| `input[type=submit] { * }` | As above. |
| `input[type=submit]:hover { * }` | As above, for the hover. |
| `input[type=submit].button__nav--primary { * }` | As above. |
| `input[type=submit].button__nav--primary:hover { * }` | As above, for the hover. |
| `.banner__content--byoh .banner__inner { background }` | The element is `.banner__text`; it keeps `$scrim` (`#21262b` at 0.4, the remap of `#000000`) from `$small-screen` up. |
| `.banner__content--deck .banner__inner { background }` | As above. |
| `.banner__content--resource .banner__inner { background }` | As above. |
| `.banner__content--team .banner__inner { background }` | As above. |
| `.banner__content--twitch .banner__inner { background }` | As above. |
| `.banner__content--byoh .banner__inner { text-shadow }` | As above. |
| `.banner__content--deck .banner__inner { text-shadow }` | As above. |
| `.banner__content--resource .banner__inner { text-shadow }` | As above. |
| `.banner__content--team .banner__inner { text-shadow }` | As above. |
| `.banner__content--twitch .banner__inner { text-shadow }` | As above. |
| `body { background }` | Removed at the person's request (2026-12-05): the left-to-right body gradient drew a hard line at 100vh through the html background image. |
| `.button { color }` | `.button` takes `color(gray, light)` (`#f0f2f3`) where the original had `#ffffff` (owner, 2026-12-14: off-white in place of pure white). |
| `.button:hover { color }` | As above, for the hover. |
| `.button.button__nav--primary { background }` | The primary nav link is `.button--primary`; it holds `#42688c` as `background-color`. |
| `.button.button__nav--primary { border-color }` | As above, for the border. |
| `.button.button__nav--primary:hover { background }` | `.button--primary:hover` holds `#4a759d` as `background-color`. |
| `.button.button__nav--primary:hover { border-color }` | As above, for the border. |
| `.button.button__nav--primary:hover { color }` | `.button--primary:hover` holds `#f0f2f3`, the remap of `#ffffff`. |
| `.button:hover { border-color }` | `.button:hover` holds `#cd4b4a` in its `border` shorthand. |
| `.footer { background }` | The footer is `.footer-container`; it holds the same gradient as `background-image`. |
| `.footer { border-top }` | The footer is `.footer-container`; it holds the same border. |
| `.header { background }` | The header is `.header-container`; it holds the same gradient as `background-image`. |
| `.header { border-bottom }` | The header is `.header-container`; it holds the same border. |
| `.header { color }` | The header is `.header-container`, which declares no color; its links are `.button` (`#f0f2f3`). |
| `a { border-bottom }` | Anchors carry no `border-bottom` (owner decision). |
| `a:hover { border-color }` | As above; the hover keeps `#a9b2bc`, the remap of `#abc0dc`, as its `color`. |
| `.header.header--alt { background }` | The home page header is the pack `.header-container` gradient; the original passed `headerClass="header--alt"` for a flat `#163545` (owner, 2026-12-14). |
| `.owl-carousel .owl-video-wrapper { background }` | The vendored stylesheet keeps its own color; the original is read through the color remap (owner, 2026-12-15: vendored styles are removed later). |
| `.owl-theme .owl-nav [class*=owl-] { color }` | The vendored stylesheet keeps its own color; the original is read through the color remap (owner, 2026-12-15: vendored styles are removed later). |
| `.owl-theme .owl-nav [class*=owl-]:hover { color }` | The vendored stylesheet keeps its own color; the original is read through the color remap (owner, 2026-12-15: vendored styles are removed later). |
| `.tingle-btn { color }` | The vendored stylesheet keeps its own color; the original is read through the color remap (owner, 2026-12-15: vendored styles are removed later). |
| `.tingle-modal-box { background }` | The vendored stylesheet keeps its own color; the original is read through the color remap (owner, 2026-12-15: vendored styles are removed later). |
| `.tingle-modal-box { background-color }` | The vendored stylesheet keeps its own color; the original is read through the color remap (owner, 2026-12-15: vendored styles are removed later). |
| `.tingle-modal__close:hover { color }` | The vendored stylesheet keeps its own color; the original is read through the color remap (owner, 2026-12-15: vendored styles are removed later). |
| `.tingle-modal__close { color }` | The vendored stylesheet keeps its own color; the original is read through the color remap (owner, 2026-12-15: vendored styles are removed later). |

## 3.6 Color remap

Each row is an original color the new stylesheet holds as another value; the audit reads the original as the new value.

| Original | New | Reason |
|---|---|---|
| `#f3f6fa` | `#f0f2f3` | `gray` `light` of the gray palette the sites share (owner, 2026-12-14). |
| `#b8c4d0` | `#a9b2bc` | `gray` `mild` of the gray palette the sites share (owner, 2026-12-14). |
| `#566677` | `#5a6877` | `gray` `mid` of the gray palette the sites share (owner, 2026-12-14). |
| `#2a3d4d` | `#434c56` | `gray` `dark` of the gray palette the sites share (owner, 2026-12-14). |
| `#163545` | `#21262b` | `gray` `jet` of the gray palette the sites share (owner, 2026-12-14). |
| `#e8eef4` | `#f0f2f3` | `neutral` `light` is `gray` `light` (owner, 2026-12-14). |
| `#dad9db` | `#f0f2f3` | `neutral` `mild` is `gray` `light` (owner, 2026-12-14). |
| `#abc0dc` | `#a9b2bc` | `neutral` `pale-dark`, the link hover, is `gray` `mild` (owner, 2026-12-14). |
| `#c1c0c1` | `#a9b2bc` | `neutral` `straight` is `gray` `mild` (owner, 2026-12-14). |
| `#7c8081` | `#5a6877` | `neutral` `dark` is `gray` `mid` (owner, 2026-12-14). |
| `#393939` | `#21262b` | `neutral` `jet` is `gray` `jet` (owner, 2026-12-14). |
| `#000000` | `#21262b` | `mono` `ink` is `gray` `jet` (owner, 2026-12-14). |
| `#ffffff` | `#f0f2f3` | `mono` `paper` is `gray` `light` (owner, 2026-12-14: off-white in place of pure white). |

## 4.3 Image mixins

None.

## 5.4 Cascade order

The owl carousel and tingle stylesheets are imported in `main.tsx` before `main.scss`. Four rules have the same specificity as a rule in those packages and win by load order: `.owl-theme .owl-dots .owl-dot` (`_carousel.scss`) and `.tingle-modal`, `.tingle-modal-box` and `.tingle-modal__close` (`_modal.scss`). Each carries a comment saying so.

## 7.1 Rows outside the grid

## 7.2 Mount point

The React mount point is `#root` in `index.html`; it carries the class `.app-root`, which has `height: 100%`. A style for `#root` goes on `.app-root` (5.1.2).

## 8.1 Coupled sub-blocks

`_social` holds `.discord__logo` (the Discord logo link). `_typography` holds `.text-upper` beside the element rules.

## 8.2 Hover and transitions

A menu entry changes `background-color` on hover. The carousel stage animates `transform` alone, at `$carousel-speed`, so it does not use `$transition` (`_carousel.scss` says so).

## 9.1 Heading exceptions

`h3` sets its own size in `_typography.scss`. `.banner__logo` is an `h1` that holds only the logo image. `.banner__full-width--video-footer h2` is absolutely positioned over art.

## 9.2 Long-form content

None. A scoped long-form block, with its tokens, is added under §1.1, §2.2 and §12.3 of this profile in the same change that first needs it.

## 11.5 Control sizes

The theme toggle is 42px; `.newsletter__input` is 44px; `.button` is 42px (16px line + 2 × `$space-sm` padding + the 2px border) and return-to-top is 44px; each carousel dot is a 38px hit area. The hamburger checkbox is 28px (`$nav-toggle-size`), the size of the icon it overlays. A menu entry is a `.button`; below `$small-screen` the open menu stacks the entries.

## 11.7 Status text

None. No component conveys status.

## 11.8 Expanding regions and tabs

The nav list expands below `$small-screen` from the hamburger checkbox (`.is-open`, set by `Nav.tsx`); the checkbox sets `aria-label` and `aria-expanded` from the same state. The carousel is a `region` with `aria-roledescription="carousel"`; its dots are buttons with `aria-label`, and `.active` marks the current dot and slide.

## 12.1 Layout components and generated rule

The layout component is `Layout` (`Layout.tsx`). There is no page-section component: `Home.tsx` and `NotFound.tsx` render `.content`, and `Home.tsx` renders bands (`.banner__full-width > .content__container`) in it. The one generated rule is the `<style id="footer-padding-style">` element in `Layout.tsx`, filled from the measured footer height. Class names in `index.html` count as markup uses.

## 12.2 Script-affected selectors

| Selector | Set by | On | Styled in |
|---|---|---|---|
| `[data-theme]` on `<html>` | `index.html` inline script; `ThemeToggle.tsx` | `<html>` | `utilities/_themes.scss`, `components/_theme-toggle.scss` |
| `.fixed` | markup (hard-coded) | `.header-container` | `_header.scss` |
| `.header-container--slim` | `Header.tsx` (`useScrolledPast`, 100px) | `.header-container` | `_header.scss`, `_theme-toggle.scss` |
| `.is-open` | `Nav.tsx` | `.nav__menu` | `_nav.scss` |
| `.is-visible` | `ScrollToTop.tsx` (`useScrolledPast`, 100px) | `.button__return-top` | `_buttons.scss` |
| `.is-position-0` | `Carousel.tsx` | `.owl-stage` | `_carousel.scss` |
| `.is-position-1` | `Carousel.tsx` | `.owl-stage` | `_carousel.scss` |
| `.is-position-2` | `Carousel.tsx` | `.owl-stage` | `_carousel.scss` |
| `.is-position-3` | `Carousel.tsx` | `.owl-stage` | `_carousel.scss` |
| `.is-position-4` | `Carousel.tsx` | `.owl-stage` | `_carousel.scss` |
| `.is-position-5` | `Carousel.tsx` | `.owl-stage` | `_carousel.scss` |
| `.is-instant` | `Carousel.tsx` | `.owl-stage` | `_carousel.scss` |
| `.active` | `Carousel.tsx` | `.owl-dot` | `_carousel.scss` |
| `.tingle-enabled` | tingle package, opened from utils/modal.ts | `<body>` | `_modal.scss` |
| `.tingle-modal` | tingle package, opened from utils/modal.ts | the modal element | `_modal.scss` |
| `.tingle-modal-box` | tingle package, opened from utils/modal.ts | the modal element | `_modal.scss` |
| `.tingle-modal-box__content` | tingle package, opened from utils/modal.ts | the modal element | `_modal.scss` |
| `.tingle-modal__close` | tingle package, opened from utils/modal.ts | the modal element | `_modal.scss` |
| `.button--gray` | none; the buttons pack ships it | none | `_buttons.scss` |

Exempt from the `is-` prefix (4.1.2): `.fixed`, `.header-container--slim`, `.active`, which the owl stylesheet also uses on slides, `.tingle-enabled`, `.tingle-modal`, `.tingle-modal-box`, `.tingle-modal-box__content`, `.tingle-modal__close`, whose names the tingle package sets, `.button--gray`.

## 12.3 Components and hooks

| Partial | Classes | Appearance |
|---|---|---|
| `_typography` | element rules, `.text-upper`, `.main-container` | Themed |
| `_buttons` | `.button`, `.button--primary`, `.button--secondary`, `.button--gray`, `.button__return-top` | Brand fills |
| `_button-variants` | `.button--control`, `.button--image`, `.button--full-width` | Brand fills |
| `_header` | `.header-container`, `.header-controls`, `.header-logo` | Brand bar |
| `_nav` | `.nav__container`, `.nav__toggle`, `.nav__toggle-icon`, `.nav__menu`, `.is-open` | Brand bar |
| `_theme-toggle` | `.theme-toggle`, `.theme-toggle__icon`, `--moon`, `--sun` | Brand bar |
| `_hero` | `.banner`, `.banner__hero--image`, `.banner__hero--video`, `.banner__overlay`, `.banner__logo`, `.banner__overlay--button-container` | Brand art |
| `_bands` | `.banner__full-width`, `.banner__full-width--alt`, `.banner__full-width--intro`, `.banner__full-width--video-footer` | Themed; `--alt` and `--video-footer` brand |
| `_content` | `.content`, `.content__container`, `.content__container--narrow`, `.content__image`, `.content__brand`, `.content__links`, `.content__subhead`, `.content__kicker`, `.flex-content` | Themed |
| `_masteries` | `.banner__content`, `.banner__content--flip`, `.banner__content--byoh`, `.banner__content--deck`, `.banner__content--resource`, `.banner__content--team`, `.banner__content--twitch`, `.banner__art`, `.banner__text`, `.banner__subname` | Brand panel |
| `_carousel` | `.owl-stage`, `.is-instant`, `.is-position-0`, `.is-position-1`, `.is-position-2`, `.is-position-3`, `.is-position-4`, `.is-position-5`, `.owl-item`, `.owl-theme`, `.owl-dots`, `.owl-dot`, `.active` | Themed |
| `_social` | `.discord__logo` | None |
| `_newsletter` | `.newsletter__input`, `.newsletter__honeypot` | Brand fill |
| `_modal` | `.tingle-modal`, `.tingle-modal--video`, `.tingle-modal-box`, `.tingle-modal-box__content`, `.tingle-modal__close`, `.tingle-enabled`, `.video-modal__container`, `.modal__title` | Brand box |
| `_not-found` | `.not-found`, `.button` | Themed |
| `_footer` | `.footer-container`, `.footer-controls`, `.footer-signature`, `.social-icon__container`, `.social-icon` | Brand bar |
| `_grid` | `.flex-content`, `.flex__small--N`, `.flex__large--N`, `.flex__wide--N` | Layout only |
| `_base` | element rules, `.main-container`, `.main-content` | Themed |
| `_app-root` | `.app-root` | Layout only |
| `_helpers` | `.mobile-only`, `.hide-on-mobile`, `.hide-on-mobile__inline`, `.hide`, `.center`, `.marg-{side}-0`, `.pad-{side}-0` | None |

Markup hooks with no rule: `.item`, `.owl-carousel`, `.owl-loaded`, `.owl-stage-outer`, `.cloned`, `.tingle-modal--default`, `.nav__toggle-switch`.

`.item` wraps a slide in `CarouselCard.tsx`. The `.owl-*` and `.cloned` hooks give the owl carousel stylesheet its selectors. `utils/modal.ts` sets `.tingle-modal--default` on the newsletter modal. `.nav__toggle-switch` is the hamburger checkbox in `Nav.tsx`; `_nav.scss` styles it by its `input[type='checkbox']` selector.

## 12.4 Runtime class names

Applies (React). Classes are set with `className`. A state-dependent class is a conditional between complete strings (`open ? 'nav__menu is-open' : 'nav__menu'`). `ContentBanner.tsx` maps each art name to a complete class string (`IMAGE_CLASSES`) and `Carousel.tsx` lists the position classes (`POSITION_CLASSES`); the checker does not resolve an indexed lookup, so a class reached only through one can be reported as unused (4.1.4).

The tingle package sets `.tingle-modal`, `.tingle-modal-box`, `.tingle-modal-box__content`, `.tingle-modal__close` at runtime, and `.tingle-enabled` on `<body>` while a modal is open; section 12.2 lists them, so no markup names them.

## 15.9 Checker settings

| Key | Value |
|---|---|
| `stack` | React 19 TSX; Vite; Dart Sass |
| `markup extensions` | `.tsx`, `.ts`, `.html` |
| `markup roots` | `.`, `../index.html` |
| `theme key files` | `../index.html`, `utils/theme.ts` |
| `exempt roles` | `dark:fill-strong` |
| `text-shadow files` | `components/_masteries.scss` |
| `!important files` | `base/_base.scss`, `utilities/_helpers.scss`, `components/_modal.scss` |

`theme key files`: the first file reads the key with `getItem('<key>')`; the second declares `STORAGE_KEY = '<key>'`. Paths are relative to `src/`. Markup roots are relative to `src/`; `.` is `src/` itself, `../index.html` is the file beside it.

---

# References

- Vite CSS and Sass: <https://vite.dev/guide/features>
- Sass interpolation, including custom property values: <https://sass-lang.com/documentation/interpolation/>
- Sass math module: <https://sass-lang.com/documentation//modules/math>
- CSS Color Adjustment Module Level 1 (`color-scheme`): <https://www.w3.org/TR/css-color-adjust-1/>
- WCAG 1.4.3 Contrast (Minimum): <https://w3c.github.io/wcag/understanding/contrast-minimum.html>
- WCAG 1.4.11 Non-text Contrast: <https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html>
- Sass mixed declarations (`mixed-decls`): <https://sass-lang.com/d/mixed-decls>
