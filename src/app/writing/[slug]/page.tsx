import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EssayList, fmtDate, Framework, WestridgeHandoff } from '@/components/blocks';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { plain } from '@/components/Inline';
import { JsonLd } from '@/components/JsonLd';
import { Prose } from '@/components/Prose';
import { ShareLinks } from '@/components/ShareLinks';
import { getEssay, getEssays, getTagHubs, relatedEssays, tagLabel } from '@/lib/content';
import { pillar } from '@/lib/pillars';
import { absolute, articleJsonLd, pageMeta } from '@/lib/seo';
import { PORTRAIT } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return getEssays().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const e = getEssay((await params).slug);
  if (!e) return {};
  return pageMeta({ title: e.seoTitle ?? e.title, description: plain(e.dek), path: `/writing/${e.slug}`, type: 'article', publishedTime: e.date });
}

export default async function EssayPage({ params }: { params: Promise<{ slug: string }> }) {
  const e = getEssay((await params).slug);
  if (!e) notFound();
  const p = pillar(e.pillar)!;
  const related = relatedEssays(e);
  const hubs = new Set(getTagHubs().map((h) => h.tag));
  const path = `/writing/${e.slug}`;
  return (
    <article>
      <JsonLd
        data={articleJsonLd({ title: e.title, description: plain(e.dek), path, date: e.date, image: absolute(`${path}/opengraph-image`), section: p.name, keywords: e.tags.map(tagLabel), wordCount: e.words, citations: e.sources.map((s) => s.url) })}
      />
      <header className="section-tight">
        <div className="wrap stack-lg" style={{ maxWidth: 900, marginLeft: 'auto', marginRight: 'auto' }}>
          <Breadcrumbs items={[{ name: 'Writing', path: '/writing' }, { name: p.name, path: `/topics/${p.slug}` }, { name: e.title, path }]} />
          <p className="eyebrow">
            {p.name}
            {e.series ? ` · ${e.series}` : ''}
          </p>
          <h1 className="h1">{e.title}</h1>
          <p className="lead">{e.dek}</p>
          <div className="byline">
            <Image src={PORTRAIT.bw.src} alt="" width={52} height={65} />
            <div>
              <p style={{ fontWeight: 800 }}>
                <Link href="/about">Avian Singh</Link>
              </p>
              <p className="small muted">
                <time dateTime={e.date}>{fmtDate(e.date)}</time> · {e.readingMinutes} min read
              </p>
            </div>
          </div>
          {e.perspective ? <p className="perspective">Perspective: this piece is my view, built on verified facts. Opinions are labelled as mine.</p> : null}
        </div>
      </header>
      <div className="wrap" style={{ maxWidth: 900, marginLeft: 'auto', marginRight: 'auto' }}>
        <Prose blocks={e.body} />
        <div style={{ margin: '3rem 0' }}>
          <Framework e={e} />
        </div>
        {e.sources.length ? (
          <section aria-labelledby="sources" className="stack" style={{ marginBottom: '3rem' }}>
            <h2 id="sources" className="h3">Sources</h2>
            <ol className="small" style={{ paddingLeft: '1.2rem' }}>
              {e.sources.map((s) => (
                <li key={s.url} style={{ margin: '0.4rem 0' }}>
                  <a className="link" href={s.url} rel="noopener">{s.title}</a>, {s.publisher}
                  {s.date ? `, ${fmtDate(s.date)}` : ''}.
                </li>
              ))}
            </ol>
          </section>
        ) : null}
        <div className="stack" style={{ marginBottom: '3rem' }}>
          <p className="small muted">
            Topics:{' '}
            {e.tags.map((t, i) => (
              <span key={t}>
                {i ? ', ' : ''}
                {hubs.has(t) ? <Link className="link" href={`/topics/tag/${t}`}>{tagLabel(t)}</Link> : tagLabel(t)}
              </span>
            ))}
          </p>
          <ShareLinks path={path} title={e.title} />
        </div>
        {e.next ? (
          <p style={{ marginBottom: '3rem' }}>
            <Link href={e.next.href} className="btn">{e.next.label}</Link>
          </p>
        ) : null}
        {e.pillar === 'deals' ? (
          <div style={{ marginBottom: '3rem' }}>
            <WestridgeHandoff placement={`essay-${e.slug}`.slice(0, 60)} />
          </div>
        ) : null}
      </div>
      <section className="section night" aria-labelledby="close-cta">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">The Close</p>
            <h2 id="close-cta" className="h2">Liked this? One like it every other Sunday.</h2>
          </div>
          <NewsletterForm id="essay-close" placement="essay-end" dark />
        </div>
      </section>
      <section className="section" aria-labelledby="related">
        <div className="wrap">
          <h2 id="related" className="h2" style={{ marginBottom: '2rem' }}>Read next</h2>
          <EssayList essays={related} />
        </div>
      </section>
    </article>
  );
}
