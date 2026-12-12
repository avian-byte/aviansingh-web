import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EssayList, PlaybookCover, SectionHead, WestridgeHandoff } from '@/components/blocks';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { essaysByPillar, getMedia, getPlaybooks } from '@/lib/content';
import { PILLARS, pillar } from '@/lib/pillars';
import { pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  return PILLARS.map((p) => ({ pillar: p.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ pillar: string }> }) {
  const p = pillar((await params).pillar);
  if (!p) return {};
  return pageMeta({ title: `${p.name}: essays and playbooks`, description: `${p.promise} ${p.intro}`.slice(0, 300), path: `/topics/${p.slug}` });
}

export default async function PillarHub({ params }: { params: Promise<{ pillar: string }> }) {
  const p = pillar((await params).pillar);
  if (!p) notFound();
  const essays = essaysByPillar(p.slug);
  const books = getPlaybooks().filter((b) => b.pillar === p.slug);
  const media = getMedia().filter((m) => m.pillar === p.slug);
  return (
    <>
      <section className="section-tight">
        <div className="wrap stack-lg">
          <Breadcrumbs items={[{ name: 'Topics', path: '/writing' }, { name: p.name, path: `/topics/${p.slug}` }]} />
          <p className="eyebrow">Pillar</p>
          <h1 className="h1">{p.name}</h1>
          <p className="lead">
            {p.promise} {p.intro}
          </p>
          <nav aria-label="Pillars" className="chips">
            {PILLARS.map((x) => (
              <Link key={x.slug} className="chip" href={`/topics/${x.slug}`} aria-current={x.slug === p.slug ? 'page' : undefined}>
                {x.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>
      {books.length ? (
        <section className="section-tight chalk">
          <div className="wrap">
            <SectionHead eyebrow="Free playbook" title={books.length > 1 ? 'Playbooks for this pillar' : 'The playbook for this pillar'} />
            <div className="grid g4">
              {books.map((b) => (
                <PlaybookCover key={b.slug} p={b} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <section className="section-tight">
        <div className="wrap">
          <SectionHead eyebrow="Essays" title={`${essays.length} ${essays.length === 1 ? 'essay' : 'essays'}`} />
          {essays.length ? (
            <EssayList essays={essays} showPillar={false} />
          ) : (
            <div className="empty stack">
              <p style={{ fontWeight: 800 }}>Nothing published here yet.</p>
              <p className="muted">{p.slug === 'media' ? 'Talks, interviews and recordings will appear here as they happen. None are published yet.' : 'The first essays for this pillar are being written.'}</p>
            </div>
          )}
          {p.slug === 'media' && !media.length ? (
            <p style={{ marginTop: '1.5rem' }}>
              <Link href="/speaking" className="btn">Book a talk or podcast</Link>
            </p>
          ) : null}
        </div>
      </section>
      <section className="section-tight chalk">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">Where this leads</p>
            <h2 className="h2">{p.fulfilment.label}</h2>
          </div>
          {p.slug === 'deals' ? (
            <WestridgeHandoff placement="pillar-deals" />
          ) : (
            <div>
              <Link href={p.fulfilment.href} className="btn">
                {p.slug === 'systems' ? 'Start a consulting enquiry' : p.slug === 'performance' ? 'Coaching with Alpha Training' : p.slug === 'media' ? 'Book Avian' : 'Get The Close'}
              </Link>
            </div>
          )}
        </div>
      </section>
      <section className="section night">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">The Close</p>
            <h2 className="h2">More {p.short.toLowerCase()}, every other Sunday.</h2>
          </div>
          <NewsletterForm id={`pillar-${p.slug}`} placement={`pillar-${p.slug}`} dark />
        </div>
      </section>
    </>
  );
}
