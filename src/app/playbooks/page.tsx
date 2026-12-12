import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PlaybookCover } from '@/components/blocks';
import { getPlaybooks } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Free playbooks: sales teams, big deals, exits, performance',
  description: 'Free playbooks by Avian Singh: Building a Sales Team From Zero, The Big Deal Playbook, The Owner’s Exit Playbook and The Operator’s Performance Baseline. Read online or download the PDF.',
  path: '/playbooks',
});

export default function Playbooks() {
  const all = getPlaybooks();
  return (
    <section className="section-tight">
      <div className="wrap stack-lg">
        <Breadcrumbs items={[{ name: 'Playbooks', path: '/playbooks' }]} />
        <p className="eyebrow">Free</p>
        <h1 className="h1">Playbooks</h1>
        <p className="lead">The systems behind the essays, written out step by step. Read them here in full, or take the PDF. No paywall, no catch: the aim is that you use them.</p>
        <div className="grid g4" style={{ marginTop: '2rem' }}>
          {all.map((p) => (
            <PlaybookCover key={p.slug} p={p} headingLevel={2} />
          ))}
        </div>
      </div>
    </section>
  );
}
