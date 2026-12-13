import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { Shelf } from '@/components/Shelf';
import { READING, SHELF_SIZE } from '@/lib/life';
import { pageMeta, shelfJsonLd } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Avian’s shelf: the books Avian Singh recommends',
  description: `${SHELF_SIZE} books Avian Singh recommends, by category: strategy, faith, leadership, sales, marketing, business, money, persuasion and negotiation, mindset and deals. The Art of War and the Bible are the musts.`,
  path: '/reading',
});

export default function Reading() {
  return (
    <>
      <section className="section-tight night">
        <div className="wrap stack-lg">
          <Breadcrumbs items={[{ name: 'Life', path: '/life' }, { name: 'Reading', path: '/reading' }]} />
          <p className="eyebrow">Avian&apos;s shelf</p>
          <h1 className="h1">{SHELF_SIZE} books. <em>Two non-negotiables.</em></h1>
          <p className="lead">The books I recommend, by what they sharpen: strategy, leadership, selling, money, persuasion, mindset and deals. The Art of War and the Bible come first. Each has one line on the idea worth taking from it.</p>
        </div>
      </section>
      <section className="section" aria-label="The shelf">
        <div className="wrap">
          <Shelf />
          <p className="small muted" style={{ marginTop: '2.5rem' }}>
            No affiliate links. Any bookshop or library will have them. <Link href="/life" className="link">Back to Life</Link>
          </p>
        </div>
      </section>
      <JsonLd data={shelfJsonLd(READING)} />
    </>
  );
}
