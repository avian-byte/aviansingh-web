import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EssayList, Photo, SectionHead } from '@/components/blocks';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { essaysByPillar } from '@/lib/content';
import { PRINCIPLES, READING } from '@/lib/life';
import { ALPHA } from '@/lib/proof';
import { pageMeta } from '@/lib/seo';
import { PHOTOS } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Life: training, Alpha Training, reading and principles',
  description: 'How Avian Singh lives the standard outside the deal room: training, coaching athletes with Alpha Training, the principles he works by, what he is reading, and the game.',
  path: '/life',
});

export default function Life() {
  const performance = essaysByPillar('performance').slice(0, 3);
  const life = essaysByPillar('life').slice(0, 3);
  return (
    <>
      <section className="section-tight night">
        <div className="wrap split rev">
          <div className="stack-lg">
            <Breadcrumbs items={[{ name: 'Life', path: '/life' }]} />
            <p className="eyebrow">Life</p>
            <h1 className="h1">One standard. <em>Every part of life.</em></h1>
            <p className="lead">The discipline that closes a deal is the same one that gets you up to train, holds a young athlete to a higher bar, and keeps family first. This is the rest of the picture.</p>
          </div>
          <Photo {...PHOTOS.worldCupStands} priority sizes="(min-width: 1280px) 460px, (min-width: 960px) 36vw, 92vw" />
        </div>
      </section>

      <section className="section" aria-labelledby="perf-title">
        <div className="wrap split">
          <div className="stack-lg">
            <p className="eyebrow">High performance</p>
            <h2 id="perf-title" className="h2">Train like it matters. <em>Coach like it matters more.</em></h2>
            <p className="lead">{ALPHA.passion} I founded it in {ALPHA.since}, and it has grown entirely by referral.</p>
            <div className="btn-row">
              <Link href="/coaching" className="btn">Alpha Training</Link>
              <Link href="/topics/performance" className="btn btn-ghost">High-performance essays</Link>
            </div>
          </div>
          <EssayList essays={performance} />
        </div>
      </section>

      <section className="section chalk" aria-labelledby="principles-title">
        <div className="wrap">
          <SectionHead eyebrow="Principles" title={<span id="principles-title">What I will not trade</span>} intro="You learn more about someone from what they will not tolerate than from a list of nice words." />
          <div className="grid g4">
            {PRINCIPLES.map(([t, d]) => (
              <div key={t} className="rule-top stack" style={{ paddingTop: '1rem' }}>
                <h3 className="h3">{t}</h3>
                <p className="muted">{d}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: '2rem' }}>
            <Link href="/writing/what-i-will-not-tolerate" className="link arrow">The longer version</Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="reading-title">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">Reading and growth</p>
            <h2 id="reading-title" className="h2">What I&apos;m reading</h2>
          </div>
          {READING.length ? (
            <ul className="list">
              {READING.map((b) => (
                <li key={b.title} style={{ padding: '1rem 0' }}>
                  <strong>{b.title}</strong>, {b.author}. <span className="muted">{b.why}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty stack">
              <p style={{ fontWeight: 700 }}>The reading list is on its way.</p>
              <p className="muted">Only books I have read and would put in your hands will be listed here, each with one line on why. Subscribers to The Close get it first.</p>
            </div>
          )}
        </div>
      </section>

      <section className="section night" aria-labelledby="game-title">
        <div className="wrap split">
          <div className="stack-lg">
            <p className="eyebrow">The game</p>
            <h2 id="game-title" className="h2">Played it. Coach it. <em>Still a fan.</em></h2>
            <p className="lead">Soccer has been part of my life for years, as a player, as a coach and as someone who will travel to watch it live.</p>
          </div>
          <Photo {...PHOTOS.worldCupBowl} sizes="(min-width: 960px) 44vw, 92vw" />
        </div>
      </section>

      {life.length ? (
        <section className="section" aria-labelledby="life-writing-title">
          <div className="wrap">
            <SectionHead eyebrow="Personal development" title={<span id="life-writing-title">On living the standard</span>} action={<Link href="/topics/life" className="btn btn-ghost">All life essays</Link>} />
            <EssayList essays={life} />
          </div>
        </section>
      ) : null}

      <section className="signal section-tight" aria-labelledby="life-close-title">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">The Close</p>
            <h2 id="life-close-title" className="h2">One lesson from the work. Every other Sunday.</h2>
          </div>
          <NewsletterForm id="life-close" placement="life-band" />
        </div>
      </section>
    </>
  );
}
