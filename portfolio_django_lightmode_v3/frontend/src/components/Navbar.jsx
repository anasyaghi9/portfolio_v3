import { useEffect, useState } from 'react';
import { visibility } from '../data/remote';
import { useI18n } from '../i18n/I18nContext';
import { ui } from '../i18n/ui';
import { profile } from '../data/content';
import { useTheme } from '../theme/ThemeContext';
import { LuArrowUpRight, LuMenu, LuX, LuSun, LuMoon } from './icons';

export const NAV_IDS = ['home', 'about', 'services', 'skills', 'projects', 'experience', 'education', 'contact'];

export function Logo() {
  return (
    <a href="#home" className="logo" aria-label={`${profile.fullName.en} — home`}>
      {profile.logo}
      <span className="logo__cursor" aria-hidden="true">_</span>
    </a>
  );
}

export default function Navbar({ active }) {
  const { t, toggle } = useI18n();
  const { theme, toggle: toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const links = NAV_IDS.map((id) => ({ id, label: t(ui.nav[id]) }));

  return (
    <>
      <a className="skip-link" href="#about">
        {t(ui.nav.skip)}
      </a>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav__inner">
          <Logo />
          <nav className="nav__links" aria-label={t(ui.nav.primary)}>
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={`nav__link ${active === l.id ? 'is-active' : ''}`}
                aria-current={active === l.id ? 'true' : undefined}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="nav__actions">
            <button type="button" className="lang-btn" onClick={toggle} aria-label={t(ui.nav.langLabel)} lang={t({ en: 'ar', ar: 'en' })}>
              {t(ui.nav.langSwitch)}
            </button>
            <button
              type="button"
              className="theme-btn"
              onClick={toggleTheme}
              aria-label={t(theme === 'dark' ? ui.nav.themeToLight : ui.nav.themeToDark)}
              aria-pressed={theme === 'light'}
            >
              <span className="theme-btn__icons" aria-hidden="true">
                <LuSun className="i-sun" />
                <LuMoon className="i-moon" />
              </span>
            </button>
            <a href="#contact" className="nav__cta">
              {t(ui.nav.letsTalk)}
              <LuArrowUpRight aria-hidden="true" />
            </a>
            <button
              type="button"
              className="nav__burger"
              aria-label={open ? t(ui.nav.close) : t(ui.nav.menu)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      <div id="mobile-menu" className={`drawer ${open ? 'is-open' : ''}`}>
        {links.map((l, i) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            style={{ '--i': i }}
            className={active === l.id ? 'is-active' : ''}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}
