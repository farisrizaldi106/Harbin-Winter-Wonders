import { useEffect, useState } from 'react';
import {
  BatteryCharging,
  Check,
  Clock,
  Layers,
  RotateCcw,
  ShieldCheck,
  SunMoon,
} from 'lucide-react';
import { formatTemp } from '../data/content';

const STORAGE_KEY = 'harbin-winter-wonders-checklist-v1';

const PILLAR_ICONS = {
  layers: Layers,
  battery: BatteryCharging,
  clock: Clock,
};

export default function SurvivalGuideSection({ t, tempUnit }) {
  const [checkedIds, setCheckedIds] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage errors
    }
  }, [checkedIds]);

  const toggleItem = (id) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id]
    );
  };

  const resetChecklist = () => setCheckedIds([]);

  const items = t.survivalGuide.checklist.items;
  const completedCount = checkedIds.length;
  const totalCount = items.length;
  const progressPct = Math.round((completedCount / totalCount) * 100);

  return (
    <section
      id="survival-guide"
      className="relative isolate overflow-hidden py-24 transition-colors duration-300 lg:py-32"
      style={{
        backgroundColor: 'var(--bg-section-alt)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div
        className="arctic-grid-bg pointer-events-none absolute inset-0 z-0 opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 top-1/3 z-0 h-[420px] w-[420px] rounded-full blur-[140px]"
        aria-hidden="true"
        style={{ backgroundColor: 'var(--ambient-orb-cyan)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        {/* Heading */}
        <div className="mb-16 max-w-3xl">
          <p
            className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em]"
            style={{ color: 'var(--accent-text)' }}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            {t.survivalGuide.eyebrow}
          </p>
          <h2
            className="font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.survivalGuide.titlePrefix} {formatTemp(-25, tempUnit)}.{' '}
            <span style={{ color: 'var(--text-heading-muted)' }}>
              {t.survivalGuide.titleSuffix}
            </span>
          </h2>
          <p
            className="mt-5 max-w-2xl text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-secondary)' }}
          >
            {t.survivalGuide.subtitle}
          </p>
        </div>

        {/* Three Editorial Pillars */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {t.survivalGuide.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon] || Layers;
            return (
              <article
                key={pillar.number}
                className="glass-panel glass-panel-hover flex flex-col rounded-3xl p-7 sm:p-8"
              >
                <div className="mb-7 flex items-center justify-between">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{
                      border: '1px solid var(--accent-border)',
                      backgroundColor: 'var(--accent-bg)',
                      color: 'var(--accent-text)',
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span
                    className="font-mono text-xs tracking-[0.2em]"
                    style={{ color: 'var(--text-subtle)' }}
                  >
                    {pillar.number}
                  </span>
                </div>

                <h3
                  className="font-display text-xl font-semibold tracking-tight sm:text-2xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {pillar.title}
                </h3>
                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {pillar.summary}
                </p>

                <ul
                  className="mt-6 space-y-3 pt-6 text-sm"
                  style={{
                    borderTop: '1px solid var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {pillar.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: 'var(--accent)' }}
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Lower Split: Night Light Timeline + Interactive Packing Checklist */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Best Light Window Timeline */}
          <div className="glass-panel rounded-3xl p-7 sm:p-8 lg:col-span-5">
            <div
              className="mb-6 flex items-center gap-2.5"
              style={{ color: 'var(--accent-text)' }}
            >
              <SunMoon className="h-4 w-4" />
              <span className="font-mono text-xs uppercase tracking-[0.2em]">
                {t.survivalGuide.timelineTitle}
              </span>
            </div>

            <div className="relative space-y-6">
              <span
                className="pointer-events-none absolute top-2 bottom-2 left-[7px] w-px"
                style={{ background: 'var(--timeline-line)' }}
                aria-hidden="true"
              />
              {t.survivalGuide.timeline.map((slot, index) => (
                <div key={slot.time} className="relative pl-8">
                  <span
                    className="absolute top-1.5 left-0 h-[15px] w-[15px] rounded-full"
                    style={
                      index === 1
                        ? {
                            border: '1px solid var(--accent-border)',
                            backgroundColor: 'var(--accent)',
                            boxShadow: 'var(--accent-pill-glow)',
                          }
                        : {
                            border: '1px solid var(--accent-border)',
                            backgroundColor: 'var(--bg-surface)',
                          }
                    }
                    aria-hidden="true"
                  />
                  <div className="flex items-baseline gap-3">
                    <span
                      className="font-mono text-sm font-medium"
                      style={{ color: 'var(--accent-text)' }}
                    >
                      {slot.time}
                    </span>
                    <h4
                      className="font-display text-base font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {slot.label}
                    </h4>
                  </div>
                  <p
                    className="mt-1 text-sm leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {slot.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Preparation Checklist */}
          <div className="glass-panel rounded-3xl p-7 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p
                  className="font-mono text-xs uppercase tracking-[0.2em]"
                  style={{ color: 'var(--accent-text)' }}
                >
                  {t.survivalGuide.checklist.eyebrow}
                </p>
                <h3
                  className="mt-2 font-display text-2xl font-semibold tracking-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t.survivalGuide.checklist.title}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-sm" style={{ color: 'var(--text-primary)' }}>
                  <span style={{ color: 'var(--accent-text)' }}>{completedCount}</span>/
                  {totalCount} {t.survivalGuide.checklist.packed}
                </span>
                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={resetChecklist}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors"
                    style={{
                      border: '1px solid var(--border-strong)',
                      backgroundColor: 'var(--bg-surface-soft)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <RotateCcw className="h-3 w-3" />
                    {t.survivalGuide.checklist.reset}
                  </button>
                )}
              </div>
            </div>

            {/* Progress Bar */}
            <div
              className="mt-5 h-2 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--progress-track)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${progressPct}%`,
                  background: 'var(--progress-fill)',
                  boxShadow: 'var(--accent-pill-glow)',
                }}
                role="progressbar"
                aria-valuenow={progressPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={t.survivalGuide.checklist.progressAria}
              />
            </div>

            {/* Checkable Items */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {items.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                const labelText = item.labelPrefix
                  ? `${item.labelPrefix}${formatTemp(-20, tempUnit)}${item.labelSuffix}`
                  : item.label;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-pressed={isChecked}
                    className="flex cursor-pointer items-start gap-3 rounded-2xl p-4 text-left transition-all duration-200"
                    style={
                      isChecked
                        ? {
                            border: '1px solid var(--accent-border)',
                            backgroundColor: 'var(--accent-bg)',
                          }
                        : {
                            border: '1px solid var(--border-subtle)',
                            backgroundColor: 'var(--bg-surface-soft)',
                          }
                    }
                  >
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-colors"
                      style={
                        isChecked
                          ? {
                              border: '1px solid var(--accent)',
                              backgroundColor: 'var(--accent)',
                              color: 'var(--accent-contrast)',
                            }
                          : {
                              border: '1px solid var(--border-strong)',
                              backgroundColor: 'transparent',
                              color: 'transparent',
                            }
                      }
                    >
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </span>
                    <span className="min-w-0">
                      <span
                        className="block font-mono text-[10px] uppercase tracking-[0.16em]"
                        style={{ color: 'var(--text-subtle)' }}
                      >
                        {item.category}
                      </span>
                      <span
                        className={`mt-0.5 block text-sm leading-snug transition-colors ${
                          isChecked ? 'line-through opacity-75' : ''
                        }`}
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {labelText}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {completedCount === totalCount && (
              <div
                className="mt-5 rounded-2xl px-4 py-3 text-sm"
                style={{
                  border: '1px solid var(--accent-border)',
                  backgroundColor: 'var(--accent-bg)',
                  color: 'var(--text-primary)',
                }}
              >
                {t.survivalGuide.checklist.completeBanner}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
