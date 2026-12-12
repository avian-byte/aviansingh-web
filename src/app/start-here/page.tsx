import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Portrait, PlaybookCover } from '@/components/blocks';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { getEssay, getPlaybook } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Start here', description: 'New to Avian Singh? Who he is, what he writes about, the five essays to read first, and the free playbook for where you are.', path: '/start-here' });

const PATHS = [
  { who: 'You lead or are building a sales team', essays: ['building-a-sales-team-from-zero', 'pipeline-is-not-revenue', 'a-sales-leaders-job-is-the-system'], playbook: 'building-a-sales-team-from-zero' },
  { who: 'You run deals or want to', essays: ['every-party-has-to-say-yes', 'market-entry-is-a-sales-problem-first', 'how-to-run-a-weekly-pipeline-review'], playbook: 'the-big-deal-playbook' },
  { who: 'You own a business and are thinking about what comes next', essays: ['every-party-has-to-say-yes', 'borrowing-trust-without-overclaiming'], playbook: 'the-owners-exit-playbook' },
  { who: 'You are building a company', essays: ['why-im-building-westridge-in-public', 'the-day-one-operating-system-for-a-new-firm', 'borrowing-trust-without-overclaiming'], playbook: 'the-big-deal-playbook' },
  { who: 'You want to perform at a higher level', essays: ['discipline-is-a-system-not-a-mood', 'the-minimum-effective-week', 'being-the-youngest-in-the-room'], playbook: 'the-operators-performance-baseline' },
] as const;

export default function StartHere() {
  return (
    <>
      <section className="section-tight">
        <div className="wrap split rev">
          <div className="stack-lg">
            <Breadcrumbs items={[{ name: 'Start here', path: '/start-here' }]} />
            <p className="eyebrow">Start here</p>
            <h1 className="h1">Welcome. Here is the short version.</h1>
            <div className="prose">
              <p>I&apos;m Avian Singh. I build sales teams and close deals, and I&apos;m building Westridge, the firm I founded, in public. I&apos;ve consulted on 100+ businesses on growth and strategy, I advise on acquisitions and dispositions across businesses and commercial real estate, I built the 13-person team behind $3B+ in sales volume, and I&apos;ve coached athletes since 2020. Alpha Training is my passion.</p>
              <p>
                I write about five things: <Link href="/topics/deals">deals and business</Link>, <Link href="/topics/systems">systems and how-to</Link>, <Link href="/topics/performance">high performance</Link>, <Link href="/topics/media">speaking and media</Link>, and a little{' '}
                <Link href="/topics/life">life</Link>. Everything is free. The newsletter, <Link href="/newsletter">The Close</Link>, comes every other Sunday.
              </p>
              <p>Pick the line below that sounds most like you.</p>
            </div>
          </div>
          <Portrait priority sizes="(min-width: 960px) 36vw, 92vw" />
        </div>
      </section>
      {PATHS.map((p, i) => {
        const pb = getPlaybook(p.playbook)!;
        return (
          <section key={p.who} className={`section-tight ${i % 2 ? '' : 'chalk'}`}>
            <div className="wrap split">
              <div className="stack">
                <p className="eyebrow">Path {i + 1}</p>
                <h2 className="h2">{p.who}</h2>
                <ol className="stack" style={{ paddingLeft: '1.2rem', marginTop: '1rem' }}>
                  {p.essays.map((s) => {
                    const e = getEssay(s)!;
                    return (
                      <li key={s}>
                        <Link className="link" href={`/writing/${s}`} style={{ fontWeight: 800 }}>
                          {e.title}
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </div>
              <div style={{ maxWidth: 300 }}>
                <PlaybookCover p={pb} />
              </div>
            </div>
          </section>
        );
      })}
      <section className="section night">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">The Close</p>
            <h2 className="h2">The best way to follow along</h2>
          </div>
          <NewsletterForm id="start-close" placement="start-here" dark />
        </div>
      </section>
    </>
  );
}
