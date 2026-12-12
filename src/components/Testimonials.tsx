import { getProof } from '@/lib/content';

/**
 * Testimonial slots. Render only records in content/proof.json, each of which must carry a written-consent record
 * (schema-enforced). With none, render nothing, or the honest fallback line when one is given.
 */
export function Testimonials({ context, title = 'In their words', fallback }: { context?: 'deals' | 'systems' | 'performance' | 'media' | 'life'; title?: string; fallback?: string }) {
  const items = getProof().testimonials.filter((t) => !context || t.context === context);
  if (!items.length) return fallback ? <p className="muted">{fallback}</p> : null;
  return (
    <section aria-label={title} className="stack-lg">
      <h2 className="h2">{title}</h2>
      <div className="grid g3">
        {items.map((t) => (
          <figure key={t.name + t.quote.slice(0, 20)} className="card" style={{ margin: 0 }}>
            <blockquote className="serif" style={{ margin: 0, fontSize: '1.15rem' }}>“{t.quote}”</blockquote>
            <figcaption className="small" style={{ marginTop: 'auto' }}>
              <strong>{t.name}</strong>, {t.role}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/** A full-width band around Testimonials that disappears entirely when there are none. */
export function TestimonialBand({ context }: { context?: 'deals' | 'systems' | 'performance' | 'media' | 'life' }) {
  const n = getProof().testimonials.filter((t) => !context || t.context === context).length;
  if (!n) return null;
  return (
    <div className="section-tight">
      <div className="wrap">
        <Testimonials context={context} />
      </div>
    </div>
  );
}
