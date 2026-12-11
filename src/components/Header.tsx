import { useCallback, useEffect, useState, type MouseEvent } from 'react';
import { scrollToAnchor } from '../utils/scroll';
import { THEME_TOGGLE } from '../utils/theme';
import ThemeToggle from './ThemeToggle';

type HeaderProps = {
  path?: string;
  className?: string;
};

// Fixed brand bar. Below 768px the menu opens from the hamburger checkbox
// (.is-open) and closes again when the page scrolls.
const Header = ({ path = '', className }: HeaderProps) => {
  const [navOpen, setNavOpen] = useState(false);
  const closeNav = useCallback(() => setNavOpen(false), []);

  useEffect(() => {
    if (!navOpen) return;

    window.addEventListener('scroll', closeNav, { passive: true });

    return () => window.removeEventListener('scroll', closeNav);
  }, [navOpen, closeNav]);

  const handleAnchorClick = (e: MouseEvent<HTMLAnchorElement>) => {
    scrollToAnchor(e, closeNav);
  };

  return (
    <div
      className={['header', className, THEME_TOGGLE ? 'header--toggle' : '']
        .filter(Boolean)
        .join(' ')}
    >
      <a className="header__logo" href="/">
        <img src="/img/header-small.png" alt="Eidetus" />
      </a>

      <div className="nav__container">
        <div className="nav__toggle">
          <input
            type="checkbox"
            name="nav-toggle"
            aria-label="Toggle the menu"
            aria-expanded={navOpen}
            checked={navOpen}
            onChange={(e) => setNavOpen(e.target.checked)}
          />
          <span className="nav__toggle-icon"></span>
        </div>
        <ul className={navOpen ? 'nav__menu is-open' : 'nav__menu'}>
          <li>
            <a
              href={`${path}#join`}
              className="button button__nav--primary"
              onClick={handleAnchorClick}
            >
              Join Us
            </a>
          </li>
          <li>
            <a href={`${path}#masteries`} className="nav__link" onClick={handleAnchorClick}>
              Masteries
            </a>
          </li>
          <li>
            <a href={`${path}#how-to-play`} className="nav__link" onClick={handleAnchorClick}>
              How to Play
            </a>
          </li>
          <li>
            <a href={`${path}#story`} className="nav__link" onClick={handleAnchorClick}>
              Story
            </a>
          </li>
        </ul>
      </div>

      {THEME_TOGGLE && <ThemeToggle />}
    </div>
  );
};

export default Header;
