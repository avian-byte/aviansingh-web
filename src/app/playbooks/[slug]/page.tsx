import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PlaybookCover, WestridgeHandoff } from '@/components/blocks';
import { LeadForm } from '@/components/forms/LeadForm';
import { JsonLd } from '@/components/JsonLd';
import { Prose } from '@/components/Prose';
import { getPlaybook, getPlaybooks } from '@/lib/content';
import { pillar } from '@/lib/pillars';
import { absolute, articleJsonLd, pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  return getPlaybooks().map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPlaybook((await params).slug);
  if (!p) return {};
  return pageMeta({ title: `${p.title} (free playbook)`, description: `${p.subtitle} ${p.promise}`.slice(0, 300), path: `/playbooks/${p.slug}`, type: 'article' });
}

export default async function PlaybookPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPlaybook((await params).slug);
  if (!p) notFound();
  const path = `/playbooks/${p.slug}`;
  const words = p.sections.reduce((n, s) => n + s.body.reduce((m, b) => m + ('text' in b ? b.text : b.items.join(' ')).split(/\s+/).length, 0), 0);
  const others = getPlaybooks().filter((x) => x.slug !== p.slug);
  return (
    <>
      <JsonLd data={articleJsonLd({ title: p.title, description: p.subtitle, path, date: p.updated, image: absolute(`${path}/opengraph-image`), section: pillar(p.pillar)?.name ?? '', keywords: [p.title], wordCount: words, citations: [] })} />
      <section className="section-tight">
        <div className="wrap stack-lg">
          <Breadcrumbs items={[{ name: 'Playbooks', path: '/playbooks' }, { name: p.title, path }]} />
          <div className="split rev">
            <div className="stack-lg">
              <p className="eyebrow">Free playbook · {pillar(p.pillar)?.name}</p>
              <h1 className="h1">{p.title}</h1>
              <p className="lead">{p.subtitle}</p>
              <p>{p.promise}</p>
              <div className="stack">
                <h2 className="h3">Inside</h2>
                <ul className="ticks">
                  {p.inside.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
              <p className="small muted">For: {p.audience}</p>
            </div>
            <div className="card" id="get" style={{ gap: '1rem' }}>
              <p className="meta">Get the PDF</p>
              <h2 className="h3">Send me the PDF</h2>
              <p>Free. You can also read the whole playbook below, no sign-up needed.</p>
              <LeadForm
                kind="playbook"
                id="playbook"
                hidden={{ playbook: p.slug }}
                submitLabel="Get the playbook"
                fields={[
                  { name: 'name', label: 'First name', required: true, autoComplete: 'given-name' },
                  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
                ]}
              />
              <p className="small">
                Or <a className="link" href={`${path}/pdf`}>open the PDF directly</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section-tight" aria-label="The playbook">
        <div className="wrap" style={{ maxWidth: 900 }}>
          {p.disclaimer ? <p className="note small" style={{ background: 'var(--chalk)', padding: '1rem', borderLeft: '4px solid var(--ink)', marginBottom: '2rem' }}>{p.disclaimer}</p> : null}
          {p.sections.map((s) => (
            <section key={s.heading} style={{ marginBottom: '2.5rem' }}>
              <h2 className="h2" style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{s.heading}</h2>
              <Prose blocks={s.body} />
            </section>
          ))}
          {p.pillar === 'deals' ? <WestridgeHandoff placement={`playbook-${p.slug}`.slice(0, 60)} /> : null}
        </div>
      </section>
      <section className="section chalk">
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: '2rem' }}>More free playbooks</h2>
          <div className="grid g3">
            {others.map((o) => (
              <PlaybookCover key={o.slug} p={o} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
