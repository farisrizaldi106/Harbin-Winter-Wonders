import { MapPin, Snowflake } from 'lucide-react';
import { HERO_WEATHER } from '../data/content';

export default function Footer({ t }) {
  const year = new Date().getFullYear();

  const navLinks = [
    { label: t.nav.attractions, href: '#attractions' },
    { label: t.nav.survivalGuide, href: '#survival-guide' },
    { label: t.nav.visitorInfo, href: '#visitor-info' },
  ];

  return (
    <footer
      className="py-14 transition-colors duration-300"
      style={{
        backgroundColor: 'var(--bg-footer)',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl"
                style={{
                  border: '1px solid var(--accent-border)',
                  backgroundColor: 'var(--accent-bg)',
                  color: 'var(--accent-text)',
                }}
              >
                <Snowflake className="h-4 w-4" />
              </span>
              <span
                className="font-display text-lg font-semibold tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                Harbin{' '}
                <span className="font-normal" style={{ color: 'var(--accent-text)' }}>
                  {t.brandSecondary}
                </span>
              </span>
            </a>
            <p
              className="mt-4 max-w-sm text-sm leading-relaxed"
              style={{ color: 'var(--text-muted)' }}
            >
              {t.footer.tagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3
              className="font-mono text-xs uppercase tracking-[0.2em]"
              style={{ color: 'var(--accent-soft-text)' }}
            >
              {t.footer.explore}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors"
                    style={{ color: 'var(--text-muted)' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'var(--accent-text)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'var(--text-muted)';
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location Column */}
          <div className="md:col-span-4">
            <h3
              className="font-mono text-xs uppercase tracking-[0.2em]"
              style={{ color: 'var(--accent-soft-text)' }}
            >
              {t.footer.coordinates}
            </h3>
            <div className="mt-4 space-y-2 text-sm">
              <p
                className="flex items-center gap-2 font-medium"
                style={{ color: 'var(--text-primary)' }}
              >
                <MapPin className="h-4 w-4" style={{ color: 'var(--accent-text)' }} />
                {t.footer.location}
              </p>
              <p className="font-mono text-xs" style={{ color: 'var(--text-subtle)' }}>
                {HERO_WEATHER.coordinates}
              </p>
              <p className="font-mono text-xs" style={{ color: 'var(--text-subtle)' }}>
                {t.footer.seasonLabel} {t.footer.seasonWindow}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div
          className="mt-12 flex flex-col gap-3 pt-8 text-xs sm:flex-row sm:items-center sm:justify-between"
          style={{
            borderTop: '1px solid var(--border-subtle)',
            color: 'var(--text-subtle)',
          }}
        >
          <p>
            © {year} {t.footer.copyright}
          </p>
          <p>{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
