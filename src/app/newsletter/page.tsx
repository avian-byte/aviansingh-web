import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'The Close: Avian Singh’s newsletter',
  description: 'The Close: one lesson from the work every other Sunday. Deals, building teams, building a firm in public, and high performance. Free, double opt-in, one-click unsubscribe.',
  path: '/newsletter',
  noindex: true,
});

export default function Newsletter() {
  return (
    <>
      <section className="section night">
        <div className="wrap split">
          <div className="stack-lg">
            <Breadcrumbs items={[{ name: 'The Close', path: '/newsletter' }]} />
            <p className="eyebrow">The newsletter</p>
            <h1 className="hero-title">
              The <span className="hl">Close</span>
            </h1>
            <p className="lead">One lesson from the work, every other Sunday. Deals, teams, building a firm, and the training to carry it. One framework you can use that week.</p>
          </div>
          <div className="stack-lg">
            <NewsletterForm id="nl" placement="newsletter-page" dark />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid g3">
          {[
            ['What you get', 'One essay-length lesson, one framework card, and when relevant one link to research from Westridge, the firm I founded. Under ten minutes to read.'],
            ['What you do not get', 'Hype, invented results, or a sales pitch every week. If I ever sell something, it will be clearly labelled.'],
            ['How it works', 'Double opt-in: one email to confirm, nothing until you click. Choose the pillars you want more of. One-click unsubscribe in every issue.'],
          ].map(([t, d]) => (
            <div key={t} className="rule-top stack" style={{ paddingTop: '1rem' }}>
              <h2 className="h3">{t}</h2>
              <p className="muted">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section-tight chalk">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">Archive</p>
            <h2 className="h2">Past issues</h2>
          </div>
          <div className="stack">
            <p className="muted">The first issue has not gone out yet. Until it does, the <Link className="link" href="/writing">essays</Link> show exactly what The Close is like.</p>
          </div>
        </div>
      </section>
    </>
  );
}
