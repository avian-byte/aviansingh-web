import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EssayList, SectionHead } from '@/components/blocks';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { getEssays, getTagHubs, tagLabel } from '@/lib/content';
import { PILLARS } from '@/lib/pillars';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Writing: essays on deals, systems and high performance',
  description: 'Essays by Avian Singh on closing deals, building sales teams, building a firm in public, and high performance. Every piece ends with a framework you can use.',
  path: '/writing',
});

export default function Writing() {
  const essays = getEssays();
  const hubs = getTagHubs();
  return (
    <>
      <section className="section-tight">
        <div className="wrap stack-lg">
          <Breadcrumbs items={[{ name: 'Writing', path: '/writing' }]} />
          <h1 className="h1">Writing</h1>
          <p className="lead">Essays from inside the work. Each one ends with a framework you can use the same week. {essays.length} essays so far, one new piece a week.</p>
          <nav aria-label="Pillars" className="chips">
            <Link className="chip" href="/writing" aria-current="page">All</Link>
            {PILLARS.map((p) => (
              <Link key={p.slug} className="chip" href={`/topics/${p.slug}`}>{p.name}</Link>
            ))}
          </nav>
        </div>
      </section>
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <EssayList essays={essays} />
          <p className="small muted" style={{ marginTop: '1.25rem' }}>
            Subscribe by RSS: <a className="link" href="/writing/feed.xml">/writing/feed.xml</a>
          </p>
        </div>
      </section>
      <section className="section-tight chalk">
        <div className="wrap">
          <SectionHead eyebrow="Topic hubs" title="Browse by topic" />
          <div className="chips">
            {hubs.map((h) => (
              <Link key={h.tag} className="chip" href={`/topics/tag/${h.tag}`}>
                {tagLabel(h.tag)} ({h.count})
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section night">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">The Close</p>
            <h2 className="h2">Get the next essay in your inbox.</h2>
          </div>
          <NewsletterForm id="writing-close" placement="writing-index" dark />
        </div>
      </section>
    </>
  );
}
