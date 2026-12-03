# Style profile: play-eidetus

Profile for `scss_style_guide.md` (§16). It holds every fact specific to play-eidetus (Vite, React 19 TSX). A rule in the core guide refers here; the core names no file, class, or value of this site. `scripts/check_styles.py --profile <this file>` reads the tables below and compares them to the code (15.7).

*Last reviewed: 2026-12-03. Stack: Vite with Dart Sass (the `sass` package; installing it is enough for `.scss`, no Vite plugin: [Vite docs](https://vite.dev/guide/features)), module system (`@use`, `@forward`, `sass:map`, `sass:color`), loaded through `src/styles/main.scss`, imported by `src/main.tsx`. Markup is React 19 TSX and `index.html`. Built-in modules load only with `@use`, and only Dart Sass supports that ([Sass docs](https://sass-lang.com/documentation//modules/math)).*

---

## 0.13 Code outside the styles

Behavior of these is Unknown until read (0.13): `utils/*`, `hooks/*`.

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
    ├── _typography.scss  _buttons.scss
    ├── _header.scss  _theme-toggle.scss  _footer.scss
    ├── _hero.scss  _bands.scss  _content.scss  _masteries.scss
    └── _carousel.scss  _social.scss  _newsletter.scss  _modal.scss  _not-found.scss
```

## 1.4 Reference site

The reference site is the base site (`patrick-petrushonis`, profile `style_profile_base_site.md`). The `utilities/` and `base/` partials, except those marked below, are copies of its files. Each copy changes only where this repository needs it.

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
| Palette | `$color-map`: `primary` (`light`, `mild`, `mid`, `dark`, `base`, `hover`, `darkest`, `deep`), `secondary` (`base`, `hover`), `gray` (`light`, `mild`, `mid`, `dark`, `jet`) |
| Site roles | `$site-roles-light`, `$site-roles-dark` (both empty) |
| Translucent tones | `$shadow`, `$scrim`, `$overlay` |
| Breakpoints | `$small-screen` 768px, `$medium-screen` 1024px, `$large-screen` 1366px |
| Font | `$font-family` |
| Spacing | `$space-xs` 5.5px, `$space-sm` 11px, `$space-md` 22px, `$space-lg` 44px |
| Fixed-bar geometry | `$header-height` 0, `$header-bar-height` 54px, `$header-bar-height-mobile` 75px, `$footer-height` 55px |
| Controls | `$control-size` 38px, `$nav-toggle-size` 28px, `$button-height` 44px |
| Content | `$content-width` 1280px, `$content-width-narrow` 1000px, `$banner-art-width` 1200px, `$banner-art-height` 180px, `$banner-text-width` 350px |
| Motion | `$transition` (`all 0.3s ease-out`), `$carousel-speed` |
| Grid | `$grid-columns` 12, `$grid-gutter` |
| Layering | `$header-container`, `$z-banner-art`, `$z-banner-text`, `$z-banner-footer`, `$z-nav-toggle` (z-index) |

## 2.3 Derived values

`$header-bar-height` equals the bar's content (30px logo + 2 × `$space-sm` padding) + the 1px border = 54px, from `$small-screen` up. `$header-bar-height-mobile` equals the logo + 2 × `$space-md` padding + the border = 75px. The theme toggle (`$control-size`) is centered in the bar: its `top` is 18px below `$small-screen` and 8px from it up (the bar minus the border minus the toggle, halved, rounded up). Its `right` below `$small-screen` is `$space-md` + `$nav-toggle-size` + `$space-sm`; `.header--toggle` makes `.nav__container` leave `$control-size` + `$space-sm` for it from `$small-screen` up; with the toggle off nothing is reserved. A change to the logo height, the bar padding, or the border updates the matching tokens and offsets in the same change.

`$header-height` is 0 because the bar is fixed over the page: `.banner` pads its top by the bar height, and `scroll-margin-top` on `.content__container` keeps the bar clear of an in-page link target.

The footer height reserved below the content is measured at runtime by `useElementHeight` in `Layout.tsx` and written as a stylesheet rule (§12.1); `$footer-height` is the shared shell's fallback before the first measurement. `$carousel-speed` equals `SPEED_MS` in `Carousel.tsx`; the autoplay delay (`AUTOPLAY_MS`) mirrors no CSS value.

## 3.1 Brand elements

`color()` applies to `.header`, `.footer`, `.banner__overlay`, `.banner__full-width--alt`, `.banner__full-width--video-footer`, `.banner__content`, `.tingle-modal-box`, anything inside them, and the brand fills `.button` and `.newsletter__input`. `.banner__full-width--alt`, `.banner__full-width--video-footer`, `.banner__content` and `.tingle-modal-box` are dark in both themes: each takes the dark roles with `@include theme-dark`.

## 3.2 Roles

| Role | Purpose | Light | Dark |
|---|---|---|---|
| `surface` | Page background | gray-light `#f3f6fa` | gray-jet `#163545` |
| `text` | Body text | gray-jet `#163545` | gray-light `#f3f6fa` |
| `text-muted` | Secondary text | gray-mid `#566677` | gray-mild `#b8c4d0` |
| `link` | Link text | primary-mild `#2a5f8f` | primary-light `#9cbad4` |
| `focus` | Focus outline | primary-mild `#2a5f8f` | primary-light `#9cbad4` |
| `border` | Structural lines | gray-mid `#566677` | gray-mid `#566677` |
| `border-subtle` | Dividers, band borders | gray-mild `#b8c4d0` | gray-dark `#2a3d4d` |
| `border-strong` | Borders that signal state | gray-mid `#566677` | gray-mild `#b8c4d0` |
| `fill-strong` | Solid fills | gray-jet `#163545` | gray-mid `#566677` |

## 3.4 Theme mechanics

An inline script in `index.html`'s `<head>` sets `data-theme` before first paint. The toggle is a component behind one flag: `THEME_TOGGLE` in `utils/theme.ts` (and `TOGGLE` in the `index.html` script) is `false`, so the site shows only in `DEFAULT_THEME` (`dark`, the site's original colors) and `Header.tsx` does not render `ThemeToggle.tsx`. With the flag `true` the component flips `data-theme` through `utils/theme.ts`, saves the choice, and follows the operating system until a choice is saved. `index.html` and `utils/theme.ts` hard-code the same `localStorage` key (`theme`), flag and default.

## 3.5 Contrast

**3.5.1** Each role meets its threshold against `surface` in both themes:

| Role | Required | Light | Dark |
|---|---|---|---|
| `text`, `text-muted`, `link` | 4.5 | 11.89, 5.44, 6.19 | 11.89, 7.27, 6.38 |
| `focus`, `border-strong`, `fill-strong` | 3 | 6.19, 5.44, 11.89 | 6.38, 7.27, **2.19** |
| `border`, `border-subtle` | none (structural) | 5.44, 1.64 | 2.19, 1.15 |

Light text (`#f3f6fa`) on the brand fills: 4.82:1 on the button red `#c63837`, 5.40:1 on the nav fill `#42688c` (and on the nav link hover), 6.54:1 on the nav fill's hover `#3a5b7b`, 5.71:1 on the red's hover `#b23231`, 7.44:1 on the modal box `#235570`, 7.79:1 on the masteries fill `#314f71`, 11.89:1 on the bars `#163545` and 14.40:1 at their darker end `#102632`. On the alt band `#2a3d4d` the dark roles give text 10.34:1, muted text 6.32:1 and links 5.55:1. Text over band art is read against `$scrim`; the checker reads roles only, so that contrast is a visual review.

Exempt role: dark `fill-strong` (2.19:1 against `surface`), listed in §15.9. No rule uses `fill-strong`.

## 4.3 Image mixins

None.

## 5.4 Cascade order

The owl carousel and tingle stylesheets are imported in `main.tsx` before `main.scss`. Four rules have the same specificity as a rule in those packages and win by load order: `.owl-theme .owl-dots .owl-dot` (`_carousel.scss`) and `.tingle-modal`, `.tingle-modal-box` and `.tingle-modal__close` (`_modal.scss`). Each carries a comment saying so.

## 7.1 Rows outside the grid

`.social__list` is a flex row with `gap`.

## 7.2 Mount point

The React mount point is `#root` in `index.html`; it carries the class `.app-root`, which has `height: 100%`. A style for `#root` goes on `.app-root` (5.1.2).

## 8.1 Coupled sub-blocks

`_social` holds `.discord__logo` (the Discord logo link) beside the social icon row. `_typography` holds `.text-upper` beside the element rules.

## 8.2 Hover and transitions

`.nav__link` changes `background-color` on hover. The carousel stage animates `transform` alone, at `$carousel-speed`, so it does not use `$transition` (`_carousel.scss` says so).

## 9.1 Heading exceptions

`h3` sets its own size in `_typography.scss`. `.banner__logo` is an `h1` that holds only the logo image. `.banner__full-width--video-footer h2` is absolutely positioned over art.

## 9.2 Long-form content

None. A scoped long-form block, with its tokens, is added under §1.1, §2.2 and §12.3 of this profile in the same change that first needs it.

## 11.5 Control sizes

The theme toggle is 38px; `.button` and `.newsletter__input` are 44px; each carousel dot is a 38px hit area. The hamburger checkbox is 28px (`$nav-toggle-size`), the size of the icon it overlays. `.nav__link` is 30px tall from `$small-screen` up, the bar's content height; below it the links are stacked rows 22px apart.

## 11.7 Status text

None. No component conveys status.

## 11.8 Expanding regions and tabs

The nav list expands below `$small-screen` from the hamburger checkbox (`.is-open`, set by `Header.tsx`); the checkbox sets `aria-label` and `aria-expanded` from the same state. The carousel is a `region` with `aria-roledescription="carousel"`; its dots are buttons with `aria-label`, and `.active` marks the current dot and slide.

## 12.1 Layout components and generated rule

The layout component is `Layout` (`Layout.tsx`). There is no page-section component: `Home.tsx` renders bands (`.banner__full-width > .content__container`) directly. The one generated rule is the `<style id="footer-padding-style">` element in `Layout.tsx`, filled from the measured footer height. Class names in `index.html` count as markup uses.

## 12.2 Script-affected selectors

| Selector | Set by | On | Styled in |
|---|---|---|---|
| `[data-theme]` on `<html>` | `index.html` inline script; `ThemeToggle.tsx` | `<html>` | `utilities/_themes.scss`, `components/_theme-toggle.scss` |
| `.is-open` | `Header.tsx` | `.nav__menu` | `_header.scss` |
| `.header--toggle` | `Header.tsx` | `.header` | `_header.scss` |
| `.is-position-0` | `Carousel.tsx` | `.owl-stage` | `_carousel.scss` |
| `.is-position-1` | `Carousel.tsx` | `.owl-stage` | `_carousel.scss` |
| `.is-position-2` | `Carousel.tsx` | `.owl-stage` | `_carousel.scss` |
| `.is-position-3` | `Carousel.tsx` | `.owl-stage` | `_carousel.scss` |
| `.is-position-4` | `Carousel.tsx` | `.owl-stage` | `_carousel.scss` |
| `.is-position-5` | `Carousel.tsx` | `.owl-stage` | `_carousel.scss` |
| `.is-instant` | `Carousel.tsx` | `.owl-stage` | `_carousel.scss` |
| `.active` | `Carousel.tsx` | `.owl-dot` | `_carousel.scss` |

Exempt from the `is-` prefix (4.1.2): `.header--toggle`, `.active`, which the owl stylesheet also uses on slides.

## 12.3 Components and hooks

| Partial | Classes | Appearance |
|---|---|---|
| `_typography` | element rules, `.text-upper` | Themed |
| `_buttons` | `.button`, `.button--image`, `.button--full-width`, `.button__nav--primary` | Brand fills |
| `_header` | `.header`, `.header--alt`, `.header--toggle`, `.header__logo`, `.nav__container`, `.nav__toggle`, `.nav__toggle-icon`, `.nav__menu`, `.is-open`, `.nav__link` | Brand bar |
| `_theme-toggle` | `.theme-toggle`, `.theme-toggle__icon`, `--moon`, `--sun` | Brand bar |
| `_hero` | `.banner`, `.banner__hero--image`, `.banner__hero--video`, `.banner__overlay`, `.banner__logo`, `.banner__overlay--button-container` | Brand art |
| `_bands` | `.banner__full-width`, `.banner__full-width--alt`, `.banner__full-width--intro`, `.banner__full-width--video-footer` | Themed; `--alt` and `--video-footer` brand |
| `_content` | `.content`, `.content__container`, `.content__container--narrow`, `.content__image`, `.content__brand`, `.content__links`, `.content__subhead`, `.content__kicker` | Themed |
| `_masteries` | `.banner__content`, `.banner__content--flip`, `.banner__content--byoh`, `.banner__content--deck`, `.banner__content--resource`, `.banner__content--team`, `.banner__content--twitch`, `.banner__art`, `.banner__text`, `.banner__subname` | Brand panel |
| `_carousel` | `.owl-stage`, `.is-instant`, `.is-position-0`, `.is-position-1`, `.is-position-2`, `.is-position-3`, `.is-position-4`, `.is-position-5`, `.owl-item`, `.owl-theme`, `.owl-dots`, `.owl-dot`, `.active` | Themed |
| `_social` | `.social__list`, `.social__link`, `.discord__logo` | None |
| `_newsletter` | `.newsletter__input`, `.newsletter__honeypot` | Brand fill |
| `_modal` | `.tingle-modal`, `.tingle-modal--video`, `.tingle-modal-box`, `.tingle-modal-box__content`, `.tingle-modal__close`, `.video-modal__container`, `.modal__title` | Brand box |
| `_not-found` | `.not-found`, `.button` | Themed |
| `_footer` | `.footer` | Brand bar |
| `_grid` | `.flex-content`, `.flex__small--N`, `.flex__large--N`, `.flex__wide--N` | Layout only |
| `_base` | element rules, `.main-container`, `.main-content` | Themed |
| `_app-root` | `.app-root` | Layout only |
| `_helpers` | `.mobile-only`, `.hide-on-mobile`, `.hide-on-mobile__inline`, `.hide`, `.center`, `.marg-{side}-0`, `.pad-{side}-0` | None |

Markup hooks with no rule: `.item`, `.owl-carousel`, `.owl-loaded`, `.owl-stage-outer`, `.cloned`, `.tingle-modal--default`.

`.item` wraps a slide in `CarouselCard.tsx`. The `.owl-*` and `.cloned` hooks give the owl carousel stylesheet its selectors. `utils/modal.ts` sets `.tingle-modal--default` on the newsletter modal.

## 12.4 Runtime class names

Applies (React). Classes are set with `className`. A state-dependent class is a conditional between complete strings (`navOpen ? 'nav__menu is-open' : 'nav__menu'`). `ContentBanner.tsx` maps each art name to a complete class string (`IMAGE_CLASSES`) and `Carousel.tsx` lists the position classes (`POSITION_CLASSES`); the checker does not resolve an indexed lookup, so a class reached only through one can be reported as unused (4.1.4).

The tingle package sets `.tingle-modal`, `.tingle-modal-box`, `.tingle-modal-box__content` and `.tingle-modal__close` at runtime, so no markup file carries them; each is reported as unused (4.1.4) and stays.

`.marg-bottom-0` and `.pad-bottom-0` are used in markup and defined in `utilities/_helpers.scss`; the checker reports them as having no rule (4.1.4) and they stay.

## 15.9 Checker settings

| Key | Value |
|---|---|
| `stack` | React 19 TSX; Vite; Dart Sass |
| `markup extensions` | `.tsx`, `.ts`, `.html` |
| `markup roots` | `.`, `../index.html` |
| `theme key files` | `../index.html`, `utils/theme.ts` |
| `exempt roles` | `dark:fill-strong` |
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
