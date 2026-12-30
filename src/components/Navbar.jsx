import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, Menu, Moon, Snowflake, Sun, X } from 'lucide-react';
import { LANGUAGES } from '../data/translations';

export default function Navbar({
  t,
  theme,
  onToggleTheme,
  lang,
  onChangeLang,
  tempUnit,
  onToggleTemp,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const navLinks = [
    { label: t.nav.attractions, href: '#attractions' },
    { label: t.nav.survivalGuide, href: '#survival-guide' },
    { label: t.nav.visitorInfo, href: '#visitor-info' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLangMenuOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [langMenuOpen]);

  const isLight = theme === 'light';

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
        style={{
          background: scrolled || mobileOpen ? 'var(--nav-bg-scrolled)' : 'var(--nav-bg-top)',
          backdropFilter: scrolled || mobileOpen ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled || mobileOpen ? 'blur(20px)' : 'none',
          borderBottom:
            scrolled || mobileOpen ? '1px solid var(--border-subtle)' : '1px solid transparent',
          boxShadow: scrolled || mobileOpen ? 'var(--nav-shadow)' : 'none',
        }}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-10">
          {/* Brand wordmark */}
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2"
            style={{ '--tw-ring-color': 'var(--accent)' }}
            onClick={() => setMobileOpen(false)}
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105"
              style={{
                border: '1px solid var(--accent-border)',
                backgroundColor: 'var(--accent-bg)',
                color: 'var(--accent-text)',
              }}
            >
              <Snowflake className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
            </span>
            <span
              className="font-display text-base font-semibold tracking-tight whitespace-nowrap sm:text-lg"
              style={{ color: 'var(--text-primary)' }}
            >
              Harbin{' '}
              <span className="font-normal" style={{ color: 'var(--accent-text)' }}>
                {t.brandSecondary}
              </span>
            </span>
          </a>

          {/* Desktop navigation (shown from lg to keep md/tablet uncrowded) */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label={t.nav.primaryAria}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium whitespace-nowrap transition-colors duration-200 hover:opacity-100"
                style={{ color: 'var(--text-secondary)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--accent-text)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop right controls */}
          <div className="hidden items-center gap-2.5 lg:flex">
            {/* Language Switcher Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
                aria-label={t.nav.languageLabel}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3 font-mono text-xs font-medium backdrop-blur-md transition-all duration-200"
                style={{
                  border: '1px solid var(--border-strong)',
                  backgroundColor: 'var(--bg-toggle-track)',
                  color: 'var(--text-primary)',
                }}
              >
                <Globe className="h-3.5 w-3.5" style={{ color: 'var(--accent-text)' }} />
                <span>{lang}</span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-200 ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                  style={{ color: 'var(--text-muted)' }}
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label={t.nav.languageLabel}
                  className="glass-panel animate-modal-in absolute right-0 mt-2.5 w-48 overflow-hidden rounded-2xl p-1.5"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  {LANGUAGES.map((entry) => {
                    const active = entry.code === lang;
                    return (
                      <button
                        key={entry.code}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => {
                          onChangeLang(entry.code);
                          setLangMenuOpen(false);
                        }}
                        className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--accent-bg)' : 'transparent',
                          color: active ? 'var(--accent-text)' : 'var(--text-secondary)',
                        }}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="font-mono font-semibold">{entry.code}</span>
                          <span className="font-sans text-[12px]">{entry.name}</span>
                        </span>
                        {active && <Check className="h-3.5 w-3.5" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Temperature Unit Toggle */}
            <div
              className="flex h-9 items-center rounded-full p-1 backdrop-blur-md"
              style={{
                border: '1px solid var(--border-strong)',
                backgroundColor: 'var(--bg-toggle-track)',
              }}
              role="group"
              aria-label={t.nav.tempUnitAria}
            >
              {['C', 'F'].map((unit) => {
                const active = tempUnit === unit;
                return (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => onToggleTemp(unit)}
                    aria-pressed={active}
                    className="cursor-pointer rounded-full px-2.5 py-1 font-mono text-[11px] font-medium leading-none transition-all duration-200"
                    style={
                      active
                        ? {
                            backgroundColor: 'var(--accent)',
                            color: 'var(--accent-contrast)',
                            boxShadow: 'var(--accent-pill-glow)',
                          }
                        : { color: 'var(--text-secondary)' }
                    }
                  >
                    °{unit}
                  </button>
                );
              })}
            </div>

            {/* Theme Toggle (Sun / Moon) */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isLight ? t.nav.switchToDark : t.nav.switchToLight}
              title={isLight ? t.nav.switchToDark : t.nav.switchToLight}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 hover:scale-105"
              style={{
                border: '1px solid var(--border-strong)',
                backgroundColor: 'var(--bg-toggle-track)',
                color: 'var(--accent-text)',
              }}
            >
              {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <a
              href="#visitor-info"
              className="ml-1 inline-flex h-9 items-center rounded-full px-4 text-xs font-semibold whitespace-nowrap backdrop-blur-md transition-all duration-300"
              style={{
                border: '1px solid var(--accent-border)',
                backgroundColor: 'var(--accent-bg)',
                color: 'var(--text-primary)',
              }}
            >
              {t.nav.planVisit}
            </a>
          </div>

          {/* Mobile & Tablet compact controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isLight ? t.nav.switchToDark : t.nav.switchToLight}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl transition-colors"
              style={{
                border: '1px solid var(--border-strong)',
                backgroundColor: 'var(--bg-toggle-track)',
                color: 'var(--accent-text)',
              }}
            >
              {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <button
              type="button"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl"
              style={{
                border: '1px solid var(--border-strong)',
                backgroundColor: 'var(--bg-toggle-track)',
                color: 'var(--text-primary)',
              }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer rendered outside header so backdrop-filter never traps position: fixed */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="fixed inset-0 top-20 z-40 flex flex-col justify-between overflow-y-auto px-6 py-8 lg:hidden"
          style={{ backgroundColor: 'var(--bg-drawer)' }}
        >
          <nav className="flex flex-col gap-1.5" aria-label={t.nav.mobileAria}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-4 py-3.5 font-display text-2xl font-medium transition-colors"
                style={{ color: 'var(--text-primary)' }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div
            className="mt-8 space-y-5 pt-6"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            {/* Language Picker Grid */}
            <div className="space-y-2.5">
              <div
                className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em]"
                style={{ color: 'var(--text-muted)' }}
              >
                <Globe className="h-3.5 w-3.5" style={{ color: 'var(--accent-text)' }} />
                {t.nav.languageLabel}
              </div>
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map((entry) => {
                  const active = entry.code === lang;
                  return (
                    <button
                      key={entry.code}
                      type="button"
                      onClick={() => onChangeLang(entry.code)}
                      className="cursor-pointer rounded-full px-3.5 py-2 font-mono text-xs font-medium transition-all"
                      style={
                        active
                          ? {
                              backgroundColor: 'var(--accent)',
                              color: 'var(--accent-contrast)',
                              boxShadow: 'var(--accent-pill-glow)',
                            }
                          : {
                              border: '1px solid var(--border-strong)',
                              backgroundColor: 'var(--bg-toggle-track)',
                              color: 'var(--text-secondary)',
                            }
                      }
                    >
                      {entry.code}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Temperature Unit Row */}
            <div className="flex items-center justify-between">
              <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {t.nav.temperatureLabel}
              </span>
              <div
                className="flex items-center rounded-full p-1"
                style={{
                  border: '1px solid var(--border-strong)',
                  backgroundColor: 'var(--bg-toggle-track)',
                }}
                role="group"
                aria-label={t.nav.tempUnitAria}
              >
                {['C', 'F'].map((unit) => {
                  const active = tempUnit === unit;
                  return (
                    <button
                      key={unit}
                      type="button"
                      onClick={() => onToggleTemp(unit)}
                      aria-pressed={active}
                      className="cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors"
                      style={
                        active
                          ? {
                              backgroundColor: 'var(--accent)',
                              color: 'var(--accent-contrast)',
                            }
                          : { color: 'var(--text-secondary)' }
                      }
                    >
                      °{unit}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Theme Row */}
            <div className="flex items-center justify-between">
              <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {t.nav.themeLabel}
              </span>
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors"
                style={{
                  border: '1px solid var(--border-strong)',
                  backgroundColor: 'var(--bg-toggle-track)',
                  color: 'var(--text-primary)',
                }}
              >
                {isLight ? (
                  <>
                    <Sun className="h-3.5 w-3.5" style={{ color: 'var(--accent-text)' }} />
                    {t.nav.lightMode}
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" style={{ color: 'var(--accent-text)' }} />
                    {t.nav.darkMode}
                  </>
                )}
              </button>
            </div>

            <a
              href="#visitor-info"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition-all"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
                boxShadow: 'var(--accent-glow)',
              }}
            >
              {t.nav.planYourVisit}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
