import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProofBar, WestridgeHandoff } from '@/components/blocks';
import { CAREER, TRICITY_FOOTNOTE } from '@/lib/proof';
import { pageMeta } from '@/lib/seo';
import { Testimonials } from '@/components/Testimonials';

export const metadata = pageMeta({
  title: 'Track record: deals, teams and numbers',
  description: 'Avian Singh’s track record: $3B+ in sales volume at HUCON, a 13-person team, a commercial function built from zero to 10+, a $1.2B pipeline and the CA$40M Tricity Plaza acquisition (footnoted).',
  path: '/track-record',
});

export default function TrackRecord() {
  return (
    <>
      <section className="section-tight">
        <div className="wrap stack-lg">
          <Breadcrumbs items={[{ name: 'Track record', path: '/track-record' }]} />
          <p className="eyebrow">Track record</p>
          <h1 className="h1">The record, with its footnotes.</h1>
          <p className="lead">Every number here is verified. Every credential says where the work was done and in what capacity. Nothing is rounded up.</p>
        </div>
      </section>
      <section className="night section-tight">
        <div className="wrap">
          <ProofBar />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          {CAREER.map((c) => (
            <article key={c.org} className="split" style={{ padding: '2.5rem 0', borderTop: '2px solid var(--ink)' }}>
              <div className="stack">
                <p className="eyebrow">{c.when}</p>
                <h2 className="h2" style={{ fontSize: '2rem' }}>{c.org}</h2>
                <p style={{ fontWeight: 800 }}>{c.role}</p>
              </div>
              <div>
                {c.points.length ? (
                  <ul className="ticks">
                    {c.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="muted">Current role.</p>
                )}
                {c.org === 'Billion Group' ? <p className="fn-light" style={{ marginTop: '1rem' }}>¹ {TRICITY_FOOTNOTE}</p> : null}
                {c.org.startsWith('Westridge') ? (
                  <p style={{ marginTop: '1rem' }}>
                    <Link className="link arrow" href="/writing/why-im-building-westridge-in-public">Why I am building it in public</Link>
                  </p>
                ) : null}
              </div>
            </article>
          ))}
          <article className="split" style={{ padding: '2.5rem 0', borderTop: '2px solid var(--ink)' }}>
            <div className="stack">
              <p className="eyebrow">2020–present</p>
              <h2 className="h2" style={{ fontSize: '2rem' }}>Alpha Training</h2>
              <p style={{ fontWeight: 800 }}>Founder and coach</p>
            </div>
            <div>
              <ul className="ticks">
                <li>Soccer performance coaching in the Greater Toronto Area, grown entirely by referral.</li>
                <li>Athletes have progressed into Canadian youth national-team environments, Toronto FC and professional academy pathways, and U.S. university athletics.</li>
              </ul>
              <p style={{ marginTop: '1rem' }}>
                <Link className="link arrow" href="/coaching">Coaching</Link>
              </p>
            </div>
          </article>
        </div>
      </section>
      <section className="section-tight chalk">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">Testimonials</p>
            <h2 className="h2">In their words</h2>
          </div>
          <Testimonials fallback="Testimonials appear here only with the person’s written consent. None are published yet." />
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap">
          <WestridgeHandoff placement="track-record" />
        </div>
      </section>
    </>
  );
}
