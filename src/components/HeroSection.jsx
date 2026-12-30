import { ArrowDown, ArrowRight, Compass, ThermometerSnowflake } from 'lucide-react';
import { HERO_WEATHER, formatTemp } from '../data/content';

export default function HeroSection({ t, tempUnit, onToggleTemp }) {
  const nextUnit = tempUnit === 'C' ? 'F' : 'C';

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pt-28 pb-12 sm:pb-16 lg:justify-center lg:pt-32 lg:pb-20"
    >
      {/* Background cinematic image */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/hero-harbin.jpg"
          alt={t.hero.heroImgAlt}
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
      </div>

      {/* Theme-aware directional & bottom atmospheric scrims */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] transition-all duration-500"
        aria-hidden="true"
        style={{ background: 'var(--hero-scrim-side)' }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-56 transition-all duration-500"
        aria-hidden="true"
        style={{ background: 'var(--hero-scrim-bottom)' }}
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/4 z-[1] h-[520px] w-[520px] rounded-full blur-[140px]"
        aria-hidden="true"
        style={{ backgroundColor: 'var(--ambient-orb-cyan)' }}
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="max-w-3xl">
          {/* Interactive Extreme Temperature Telemetry Pill */}
          <div
            className="mb-8 inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl px-4 py-2.5 backdrop-blur-xl transition-colors duration-300 sm:rounded-full sm:py-2"
            style={{
              backgroundColor: 'var(--bg-pill)',
              border: '1px solid var(--border-strong)',
              boxShadow: 'var(--glass-shadow)',
            }}
          >
            <span
              className="inline-flex items-center gap-2"
              style={{ color: 'var(--accent-text)' }}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
                <span
                  className="relative inline-flex h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              </span>
              <ThermometerSnowflake className="h-4 w-4" />
              <span
                className="font-mono text-sm font-medium tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {formatTemp(HERO_WEATHER.tempC, tempUnit)}
              </span>
            </span>

            <span
              className="hidden h-3.5 w-px sm:inline-block"
              style={{ backgroundColor: 'var(--border-strong)' }}
              aria-hidden="true"
            />

            <span className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
              {t.hero.feelsLike} {formatTemp(HERO_WEATHER.feelsLikeC, tempUnit)}
              <span style={{ color: 'var(--text-muted)' }}> · {t.hero.condition}</span>
            </span>

            <button
              type="button"
              onClick={() => onToggleTemp(nextUnit)}
              className="cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium transition-colors"
              style={{
                border: '1px solid var(--accent-border)',
                backgroundColor: 'var(--accent-bg)',
                color: 'var(--accent-text)',
              }}
            >
              {t.hero.switchTo} °{nextUnit}
            </button>
          </div>

          {/* Display Headline */}
          <h1
            className="font-display text-[clamp(2.5rem,6vw,5.25rem)] font-semibold leading-[1.06] tracking-[-0.03em]"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.hero.headlineLine1}
            <br />
            <span className="text-ice-gradient">{t.hero.headlineLine2}</span>
          </h1>

          {/* Sub-headline */}
          <p
            className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg md:text-[1.12rem]"
            style={{ color: 'var(--text-secondary)' }}
          >
            {t.hero.subheadline}
          </p>

          {/* CTA Actions */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#attractions"
              className="group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:brightness-110 sm:text-[15px]"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
                boxShadow: 'var(--accent-glow)',
              }}
            >
              {t.hero.primaryCta}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#survival-guide"
              className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium backdrop-blur-xl transition-all duration-300 sm:text-[15px]"
              style={{
                border: '1px solid var(--border-strong)',
                backgroundColor: 'var(--bg-pill)',
                color: 'var(--text-primary)',
              }}
            >
              <Compass className="h-4 w-4" style={{ color: 'var(--accent-text)' }} />
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div
          className="mt-16 grid grid-cols-2 gap-4 pt-8 sm:grid-cols-4 lg:mt-20 lg:max-w-4xl"
          style={{ borderTop: '1px solid var(--border-subtle)' }}
        >
          {t.hero.stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div
                className="font-mono text-xl font-medium tracking-tight sm:text-2xl"
                style={{ color: 'var(--text-primary)' }}
              >
                {stat.value}
              </div>
              <div
                className="text-xs uppercase tracking-[0.14em]"
                style={{ color: 'var(--text-muted)' }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#attractions"
        aria-label={t.hero.scrollAria}
        className="absolute right-8 bottom-8 z-10 hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors lg:inline-flex"
        style={{ color: 'var(--text-muted)' }}
      >
        {t.hero.scroll}
        <ArrowDown className="h-3.5 w-3.5 animate-float-slow" />
      </a>
    </section>
  );
}
