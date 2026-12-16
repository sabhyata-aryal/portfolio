import { useEffect, useRef, useState } from 'react';
import { navLinks } from '../data/content';

export default function Nav({ onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuToggleRef.current?.focus();
    };

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    if (window.matchMedia('(max-width: 900px)').matches) {
      menuToggleRef.current?.focus();
    }
  };

  return (
    <nav aria-label="Main navigation">
      <a href="#hero" className="nav-logo" data-cursor="link" onClick={closeMenu}>
        <span className="logo-mark">SA</span>
        <span className="logo-word">Sabhyata Aryal</span>
      </a>
      <button
        ref={menuToggleRef}
        type="button"
        className="nav-menu-toggle"
        data-cursor="link"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="nav-menu-icon" aria-hidden="true" />
      </button>
      <div className={`nav-right${menuOpen ? ' is-open' : ''}`}>
        <ul className="nav-links" id="primary-navigation">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a href={href} data-cursor="link" onClick={closeMenu}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          id="themeToggle"
          className="theme-toggle"
          data-cursor="link"
          aria-label="Toggle dark mode"
          onClick={onToggleTheme}
        >
          <span className="theme-icon theme-icon-sun">☀</span>
          <span className="theme-icon theme-icon-moon">☾</span>
        </button>
      </div>
    </nav>
  );
}
