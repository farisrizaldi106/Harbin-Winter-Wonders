import { ArrowUpRight, Coffee, Sparkles, Thermometer } from 'lucide-react';
import { ATTRACTION_META, formatTemp } from '../data/content';

export default function AttractionsSection({ t, tempUnit, onSelectAttraction }) {
  const combined = ATTRACTION_META.map((meta) => ({
    ...meta,
    ...(t.attractionsSection.items[meta.id] || {}),
  }));
  const [featured, ...others] = combined;

  return (
    <section id="attractions" className="relative isolate py-24 lg:py-32">
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute top-40 right-0 z-0 h-[440px] w-[440px] rounded-full blur-[140px]"
        aria-hidden="true"
        style={{ backgroundColor: 'var(--ambient-orb-sky)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p
              className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em]"
              style={{ color: 'var(--accent-text)' }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.attractionsSection.eyebrow}
            </p>
            <h2
              className="font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.attractionsSection.title}
            </h2>
          </div>
          <p
            className="max-w-md text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-muted)' }}
          >
            {t.attractionsSection.subtitle}
          </p>
        </div>

        {/* Modern Bento Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {/* Featured Photo Card: sharp original photo + bottom dark scrim + soft pop-out shadow in Light Mode */}
          <button
            type="button"
            onClick={() => onSelectAttraction(featured.id)}
            className="attraction-photo-card group relative flex min-h-[380px] cursor-pointer flex-col justify-between overflow-hidden rounded-3xl bg-[#040914] p-7 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:p-9 md:col-span-2 lg:col-span-8 lg:min-h-[460px] lg:p-10"
          >
            <img
              src={featured.image}
              alt={featured.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="photo-card-scrim pointer-events-none absolute inset-0" aria-hidden="true" />

            <div className="relative z-10 flex items-center justify-between gap-4">
              <span className="inline-flex items-center rounded-full border border-cyan-300/35 bg-[#040914]/65 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-200 backdrop-blur-md">
                {featured.category}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-200/25 bg-[#040914]/60 text-sky-100 backdrop-blur-md transition-all duration-300 group-hover:border-cyan-300/70 group-hover:bg-cyan-400 group-hover:text-[#040914]">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            <div className="relative z-10 max-w-xl space-y-3">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-sky-50 sm:text-3xl lg:text-4xl">
                  {featured.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {featured.shortDescription}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-sky-200/90">
                <span>
                  {t.attractionsSection.bestPrefix} {featured.bestTime}
                </span>
                <span className="h-1 w-1 rounded-full bg-cyan-400/80" aria-hidden="true" />
                <span>{featured.duration}</span>
              </div>
            </div>
          </button>

          {/* Secondary Cards */}
          {others.map((item, idx) => {
            const spanClass =
              idx === 0
                ? 'lg:col-span-4 min-h-[340px] lg:min-h-[460px]'
                : idx === 1 || idx === 2
                  ? 'lg:col-span-6 min-h-[340px] lg:min-h-[380px]'
                  : idx === 3
                    ? 'lg:col-span-7 min-h-[340px] lg:min-h-[360px]'
                    : 'lg:col-span-5 min-h-[340px] lg:min-h-[360px]';

            if (!item.image) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectAttraction(item.id)}
                  className={`glass-panel glass-panel-hover attraction-photo-card group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl p-7 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:p-8 ${spanClass}`}
                >
                  <div
                    className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full blur-[90px] opacity-80 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ backgroundColor: 'var(--warm-glow)' }}
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full blur-[100px]"
                    style={{ backgroundColor: 'var(--ambient-orb-cyan)' }}
                    aria-hidden="true"
                  />
                  <div
                    className="arctic-grid-bg pointer-events-none absolute inset-0 opacity-40"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span
                      className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] backdrop-blur-md"
                      style={{
                        border: '1px solid var(--warm-border)',
                        backgroundColor: 'var(--warm-bg)',
                        color: 'var(--warm-text)',
                      }}
                    >
                      <Coffee className="h-3 w-3" />
                      {item.category}
                    </span>
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300"
                      style={{
                        border: '1px solid var(--border-strong)',
                        backgroundColor: 'var(--bg-surface-soft)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {/* Thermal Contrast Telemetry */}
                  <div
                    className="relative z-10 my-6 inline-flex items-center gap-4 self-start rounded-2xl px-4 py-3 backdrop-blur-md"
                    style={{
                      border: '1px solid var(--border-strong)',
                      backgroundColor: 'var(--bg-surface-soft)',
                    }}
                  >
                    <Thermometer className="h-4 w-4" style={{ color: 'var(--warm-text)' }} />
                    <div className="flex items-baseline gap-2.5 font-mono text-sm">
                      <span style={{ color: 'var(--accent-text)' }}>
                        {formatTemp(item.idealTempC, tempUnit)}
                      </span>
                      <span style={{ color: 'var(--text-subtle)' }}>→</span>
                      <span className="font-medium" style={{ color: 'var(--warm-text)' }}>
                        +{item.indoorTempC ? formatTemp(item.indoorTempC, tempUnit) : ''}
                      </span>
                    </div>
                  </div>

                  <div className="relative z-10">
                    <h3
                      className="font-display text-xl font-semibold tracking-tight sm:text-2xl"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="mt-2 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.shortDescription}
                    </p>
                    <div
                      className="mt-4 flex flex-wrap items-center gap-3 font-mono text-[11px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <span>{item.bestTime}</span>
                      <span
                        className="h-1 w-1 rounded-full"
                        style={{ backgroundColor: 'var(--warm-text)' }}
                        aria-hidden="true"
                      />
                      <span>{item.duration}</span>
                    </div>
                  </div>
                </button>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectAttraction(item.id)}
                className={`attraction-photo-card group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl bg-[#040914] p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:p-8 ${spanClass}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="photo-card-scrim pointer-events-none absolute inset-0" aria-hidden="true" />

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full border border-sky-200/25 bg-[#040914]/65 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-sky-200 backdrop-blur-md">
                    {item.category}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-sky-200/25 bg-[#040914]/60 text-sky-100 backdrop-blur-md transition-all duration-300 group-hover:border-cyan-300/70 group-hover:bg-cyan-400 group-hover:text-[#040914]">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <div className="relative z-10 space-y-2.5">
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-sky-50 sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-200">
                      {item.shortDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-0.5 font-mono text-[11px] text-sky-200/90">
                    <span>
                      {t.attractionsSection.bestPrefix} {item.bestTime}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-cyan-400/80" aria-hidden="true" />
                    <span>{item.duration}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
