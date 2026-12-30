import { ArrowUpRight, Compass } from 'lucide-react';

export default function CtaBanner({ t }) {
  return (
    <section className="relative pb-24 lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div
          className="glass-panel relative overflow-hidden rounded-[2rem] px-7 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20"
          style={{ border: '1px solid var(--accent-border)' }}
        >
          <div
            className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full blur-[110px]"
            style={{ backgroundColor: 'var(--ambient-orb-cyan)' }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full blur-[110px]"
            style={{ backgroundColor: 'var(--ambient-orb-sky)' }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p
                className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em]"
                style={{ color: 'var(--accent-text)' }}
              >
                <Compass className="h-3.5 w-3.5" />
                {t.cta.eyebrow}
              </p>
              <h2
                className="font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
                style={{ color: 'var(--text-primary)' }}
              >
                {t.cta.titlePrefix}{' '}
                <span className="text-ice-gradient">{t.cta.titleAccent}</span>
              </h2>
              <p
                className="mt-4 max-w-xl text-sm leading-relaxed sm:text-base"
                style={{ color: 'var(--text-secondary)' }}
              >
                {t.cta.subtitle}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-4">
              <a
                href="#attractions"
                className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:brightness-110"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                  boxShadow: 'var(--accent-glow)',
                }}
              >
                {t.cta.primary}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#survival-guide"
                className="inline-flex items-center rounded-full px-6 py-3.5 text-sm font-medium transition-colors"
                style={{
                  border: '1px solid var(--border-strong)',
                  backgroundColor: 'var(--bg-surface-soft)',
                  color: 'var(--text-primary)',
                }}
              >
                {t.cta.secondary}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
