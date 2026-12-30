import { CalendarRange, Globe, Info, Ticket, TrainFront } from 'lucide-react';

const VISITOR_ICONS = {
  train: TrainFront,
  calendar: CalendarRange,
  ticket: Ticket,
};

export default function VisitorInfoSection({ t }) {
  return (
    <section id="visitor-info" className="relative isolate py-24 lg:py-32">
      <div
        className="pointer-events-none absolute right-1/4 bottom-20 z-0 h-[400px] w-[400px] rounded-full blur-[140px]"
        aria-hidden="true"
        style={{ backgroundColor: 'var(--ambient-orb-sky)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        {/* Heading */}
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p
              className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em]"
              style={{ color: 'var(--accent-text)' }}
            >
              <Globe className="h-3.5 w-3.5" />
              {t.visitorInfo.eyebrow}
            </p>
            <h2
              className="font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.visitorInfo.title}
            </h2>
          </div>
          <p
            className="max-w-md text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-muted)' }}
          >
            {t.visitorInfo.subtitle}
          </p>
        </div>

        {/* 3 Info Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {t.visitorInfo.blocks.map((block) => {
            const Icon = VISITOR_ICONS[block.icon] || Globe;
            return (
              <article
                key={block.id}
                className="glass-panel glass-panel-hover flex flex-col rounded-3xl p-7 sm:p-8"
              >
                <div className="mb-7 flex items-center gap-3.5">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-2xl"
                    style={{
                      border: '1px solid var(--accent-border)',
                      backgroundColor: 'var(--accent-bg)',
                      color: 'var(--accent-text)',
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span
                    className="font-mono text-xs uppercase tracking-[0.18em]"
                    style={{ color: 'var(--accent-soft-text)' }}
                  >
                    {block.eyebrow}
                  </span>
                </div>

                <h3
                  className="font-display text-xl font-semibold tracking-tight sm:text-2xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {block.title}
                </h3>

                <dl
                  className="mt-6 space-y-5 pt-6"
                  style={{ borderTop: '1px solid var(--border-subtle)' }}
                >
                  {block.items.map((item) => (
                    <div key={item.label}>
                      <dt className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                        {item.label}
                      </dt>
                      <dd
                        className="mt-1 text-sm leading-relaxed"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            );
          })}
        </div>

        {/* Practical Note Strip */}
        <div
          className="mt-8 flex items-start gap-3.5 rounded-2xl px-5 py-4 text-xs leading-relaxed sm:items-center sm:text-sm"
          style={{
            border: '1px solid var(--border-subtle)',
            backgroundColor: 'var(--bg-surface)',
            color: 'var(--text-muted)',
          }}
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0"
            style={{ color: 'var(--accent-text)' }}
          />
          <p>
            <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
              {t.visitorInfo.noteLabel}
            </span>{' '}
            {t.visitorInfo.noteText}
          </p>
        </div>
      </div>
    </section>
  );
}
