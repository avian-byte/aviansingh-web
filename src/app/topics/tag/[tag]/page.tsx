import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EssayList } from '@/components/blocks';
import { getEssays, getTagHubs, tagLabel } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

/** Programmatic topic hubs: one page per tag used by two or more essays. */
export const dynamicParams = false;
export function generateStaticParams() {
  return getTagHubs().map((h) => ({ tag: h.tag }));
}
export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }) {
  const tag = (await params).tag;
  return pageMeta({ title: `${tagLabel(tag)}: essays by Avian Singh`, description: `Essays and frameworks by Avian Singh on ${tagLabel(tag).toLowerCase()}.`, path: `/topics/tag/${tag}` });
}

export default async function TagHub({ params }: { params: Promise<{ tag: string }> }) {
  const tag = (await params).tag;
  const essays = getEssays().filter((e) => e.tags.includes(tag));
  if (essays.length < 2) notFound();
  const others = getTagHubs().filter((h) => h.tag !== tag);
  return (
    <section className="section-tight">
      <div className="wrap stack-lg">
        <Breadcrumbs items={[{ name: 'Topics', path: '/writing' }, { name: tagLabel(tag), path: `/topics/tag/${tag}` }]} />
        <p className="eyebrow">Topic</p>
        <h1 className="h1">{tagLabel(tag)}</h1>
        <p className="lead">
          {essays.length} essays on {tagLabel(tag).toLowerCase()}, each with a framework you can use this week.
        </p>
        <EssayList essays={essays} />
        <div className="stack">
          <h2 className="h3">Other topics</h2>
          <div className="chips">
            {others.map((h) => (
              <Link key={h.tag} className="chip" href={`/topics/tag/${h.tag}`}>
                {tagLabel(h.tag)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
