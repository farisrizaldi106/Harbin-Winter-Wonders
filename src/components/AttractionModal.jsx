import { useEffect } from 'react';
import { Camera, Check, Clock, Coffee, Sparkles, ThermometerSnowflake, X } from 'lucide-react';
import { ATTRACTION_META, formatTemp } from '../data/content';

export default function AttractionModal({ t, attractionId, tempUnit, onClose }) {
  const meta = attractionId ? ATTRACTION_META.find((item) => item.id === attractionId) : null;
  const copy = attractionId ? t.attractionsSection.items[attractionId] : null;
  const attraction = meta && copy ? { ...meta, ...copy } : null;

  useEffect(() => {
    if (!attraction) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [attraction, onClose]);

  if (!attraction) return null;

  const hasImage = Boolean(attraction.image);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="attraction-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label={t.modal.closeAria}
        onClick={onClose}
        className="fixed inset-0 cursor-pointer backdrop-blur-md"
        style={{ backgroundColor: 'var(--bg-modal-backdrop)' }}
      />

      {/* Panel */}
      <div
        className="animate-modal-in relative z-10 max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-3xl shadow-[0_32px_100px_-20px_rgba(0,0,0,0.45)] transition-colors duration-300"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-strong)',
        }}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={t.modal.closeAria}
          className="absolute top-4 right-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full backdrop-blur-md transition-all"
          style={
            hasImage
              ? {
                  border: '1px solid rgba(186,230,253,0.3)',
                  backgroundColor: 'rgba(4,9,20,0.72)',
                  color: '#f0f9ff',
                }
              : {
                  border: '1px solid var(--border-strong)',
                  backgroundColor: 'var(--bg-pill)',
                  color: 'var(--text-primary)',
                }
          }
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image Header or Thermal Refuge Header */}
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          {hasImage ? (
            <>
              <img
                src={attraction.image}
                alt={attraction.title}
                className="h-full w-full object-cover"
              />
              <div className="photo-card-scrim pointer-events-none absolute inset-0" />
            </>
          ) : (
            <div
              className="relative flex h-full w-full items-center justify-center overflow-hidden"
              style={{ background: 'var(--refuge-modal-bg)' }}
            >
              <div
                className="pointer-events-none absolute -top-12 right-10 h-72 w-72 rounded-full blur-[110px]"
                style={{ backgroundColor: 'var(--warm-glow)' }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-16 left-10 h-72 w-72 rounded-full blur-[110px]"
                style={{ backgroundColor: 'var(--ambient-orb-cyan)' }}
                aria-hidden="true"
              />
              <div
                className="arctic-grid-bg pointer-events-none absolute inset-0 opacity-45"
                aria-hidden="true"
              />
              <div
                className="relative z-10 flex items-center gap-5 rounded-3xl px-7 py-5 backdrop-blur-xl"
                style={{
                  border: '1px solid var(--border-strong)',
                  backgroundColor: 'var(--bg-pill)',
                }}
              >
                <Coffee className="h-7 w-7" style={{ color: 'var(--warm-text)' }} />
                <div className="font-mono text-2xl sm:text-3xl">
                  <span style={{ color: 'var(--accent-text)' }}>
                    {formatTemp(attraction.idealTempC, tempUnit)}
                  </span>
                  <span className="mx-3" style={{ color: 'var(--text-subtle)' }}>
                    →
                  </span>
                  <span style={{ color: 'var(--warm-text)' }}>
                    +{attraction.indoorTempC ? formatTemp(attraction.indoorTempC, tempUnit) : ''}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="absolute bottom-5 left-6 right-6 sm:bottom-7 sm:left-8 sm:right-8">
            <span
              className="inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] backdrop-blur-md"
              style={
                hasImage
                  ? {
                      border: '1px solid rgba(103,232,249,0.35)',
                      backgroundColor: 'rgba(4,9,20,0.7)',
                      color: '#bae6fd',
                    }
                  : {
                      border: '1px solid var(--warm-border)',
                      backgroundColor: 'var(--warm-bg)',
                      color: 'var(--warm-text)',
                    }
              }
            >
              {attraction.category}
            </span>
            <h3
              id="attraction-modal-title"
              className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-4xl"
              style={{ color: hasImage ? '#f0f9ff' : 'var(--text-primary)' }}
            >
              {attraction.title}
            </h3>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-7 p-6 sm:p-8">
          {/* Quick Specs */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { icon: Sparkles, label: t.modal.bestWindow, value: attraction.bestTime },
              { icon: Clock, label: t.modal.duration, value: attraction.duration },
              {
                icon: ThermometerSnowflake,
                label: t.modal.avgTemp,
                value: formatTemp(attraction.idealTempC, tempUnit),
              },
            ].map((spec) => {
              const Icon = spec.icon;
              return (
                <div
                  key={spec.label}
                  className="rounded-2xl p-4"
                  style={{
                    border: '1px solid var(--border-subtle)',
                    backgroundColor: 'var(--bg-surface-soft)',
                  }}
                >
                  <div
                    className="flex items-center gap-2 text-xs"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <Icon className="h-3.5 w-3.5" style={{ color: 'var(--accent-text)' }} />
                    {spec.label}
                  </div>
                  <div
                    className="mt-1.5 font-mono text-sm font-medium"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {spec.value}
                  </div>
                </div>
              );
            })}
          </div>

          <p
            className="text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-secondary)' }}
          >
            {attraction.fullDescription}
          </p>

          {/* Highlights */}
          <div>
            <h4
              className="font-mono text-xs uppercase tracking-[0.2em]"
              style={{ color: 'var(--accent-text)' }}
            >
              {t.modal.highlights}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {attraction.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-sm"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: 'var(--accent-bg)',
                      color: 'var(--accent-text)',
                    }}
                  >
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Photography Tip */}
          <div
            className="flex items-start gap-3.5 rounded-2xl p-5"
            style={{
              border: '1px solid var(--accent-border)',
              backgroundColor: 'var(--accent-bg)',
            }}
          >
            <Camera
              className="mt-0.5 h-5 w-5 shrink-0"
              style={{ color: 'var(--accent-text)' }}
            />
            <div>
              <div
                className="text-xs font-medium uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent-soft-text)' }}
              >
                {t.modal.photoTip}
              </div>
              <p
                className="mt-1 text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {attraction.photoTip}
              </p>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full px-6 py-2.5 text-sm font-medium transition-all"
              style={{
                border: '1px solid var(--accent-border)',
                backgroundColor: 'var(--accent-bg)',
                color: 'var(--text-primary)',
              }}
            >
              {t.modal.closePreview}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
