import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProofBar, WestridgeHandoff } from '@/components/blocks';
import { ADVISORY, CAREER, CREDENTIAL_NOTE } from '@/lib/proof';
import { pageMeta } from '@/lib/seo';
import { Testimonials } from '@/components/Testimonials';

export const metadata = pageMeta({
  title: 'Track record: deals, teams and numbers',
  description: 'Avian Singh’s track record: 100+ businesses consulted on growth and strategy, buy- and sell-side transaction advice, a 13-person team behind $3B+ in sales volume, a commercial function built from zero to 10+, a $1.2B pipeline and a CA$40M acquisition.',
  path: '/track-record',
});

export default function TrackRecord() {
  return (
    <>
      <section className="section-tight">
        <div className="wrap stack-lg">
          <Breadcrumbs items={[{ name: 'Track record', path: '/track-record' }]} />
          <p className="eyebrow">Track record</p>
          <h1 className="h1">The record. <em>Nothing rounded up.</em></h1>
          <p className="lead">Every number here is verified, and every credential says in what capacity the work was done. Deals in commercial real estate, businesses and capital, and sometimes the infrastructure underneath them.</p>
        </div>
      </section>
      <section className="night section-tight">
        <div className="wrap">
          <ProofBar />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <article className="split" style={{ padding: '2.5rem 0', borderTop: '1px solid var(--ink)' }}>
            <div className="stack">
              <p className="eyebrow">Across the career</p>
              <h2 className="h2" style={{ fontSize: '2rem' }}>Consulting and transaction advisory</h2>
              <p style={{ fontWeight: 700 }}>Advisor</p>
            </div>
            <div>
              <ul className="ticks">
                <li>{ADVISORY.consulting}</li>
                <li>{ADVISORY.transactions}</li>
              </ul>
              <p className="muted" style={{ marginTop: '1rem' }}>Client names and deal terms stay confidential. Deal enquiries are handled by Westridge.</p>
            </div>
          </article>
          {CAREER.map((c) => (
            <article key={c.org} className="split" style={{ padding: '2.5rem 0', borderTop: '1px solid var(--ink)' }}>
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
                {c.org === 'Real estate & investment' ? <p className="fn-light" style={{ marginTop: '1rem' }}>¹ {CREDENTIAL_NOTE}</p> : null}
                {c.org.startsWith('Westridge') ? (
                  <p style={{ marginTop: '1rem' }}>
                    <Link className="link arrow" href="/writing/why-im-building-westridge-in-public">Why I am building it in public</Link>
                  </p>
                ) : null}
              </div>
            </article>
          ))}
          <article className="split" style={{ padding: '2.5rem 0', borderTop: '1px solid var(--ink)' }}>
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
