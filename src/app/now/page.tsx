import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { pageMeta } from '@/lib/seo';
import { westridgeUrl } from '@/lib/site';

export const metadata = pageMeta({ title: 'Now: what Avian Singh is focused on', description: 'What Avian Singh is working on now: building Westridge, The Close, the playbooks, and coaching with Alpha Training.', path: '/now' });

/** A /now page (nownownow.com convention). Update monthly, with the date in the eyebrow. */
export default function Now() {
  return (
    <section className="section-tight">
      <div className="wrap stack-lg" style={{ maxWidth: 860 }}>
        <Breadcrumbs items={[{ name: 'Now', path: '/now' }]} />
        <p className="eyebrow">Now · updated December 12, 2026</p>
        <h1 className="h1">What I am focused on now</h1>
        <div className="prose">
          <h2>Building Westridge</h2>
          <p>
            Setting up <a href={westridgeUrl('', 'now')}>Westridge Holdings</a>, the firm I founded: the operating systems, the compliance register, the research engine, and the first relationships. I write about the
            process in the <Link href="/topics/deals">Deals &amp; business</Link> pillar.
          </p>
          <h2>Launching this platform</h2>
          <p>
            This site, <Link href="/newsletter">The Close</Link> and four free <Link href="/playbooks">playbooks</Link> went live this month. Next: one new essay a week.
          </p>
          <h2>Day job</h2>
          <p>Manager, National &amp; Key Accounts at Schindler.</p>
          <h2>Coaching</h2>
          <p>
            Training athletes with <Link href="/coaching">Alpha Training</Link>, as I have since 2020.
          </p>
          <h2>Training</h2>
          <p>
            Keeping my own <Link href="/writing/the-minimum-effective-week">minimum effective week</Link> around all of the above.
          </p>
        </div>
      </div>
    </section>
  );
}
