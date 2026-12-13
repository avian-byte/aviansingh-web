import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EssayList, Photo, SectionHead } from '@/components/blocks';
import { LetterCta } from '@/components/LetterCta';
import { Shelf } from '@/components/Shelf';
import { essaysByPillar } from '@/lib/content';
import { PRINCIPLES, SHELF_SIZE } from '@/lib/life';
import { ALPHA } from '@/lib/proof';
import { pageMeta } from '@/lib/seo';
import { PHOTOS } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Life: training, Alpha Training, reading and principles',
  description: 'How Avian Singh lives the standard outside the deal room: training, coaching athletes with Alpha Training, the principles he works by, the books he recommends, and the game.',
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
        <div className="wrap">
          <SectionHead
            eyebrow="Reading and growth"
            title={<span id="reading-title">Avian&apos;s shelf: <em>{SHELF_SIZE} books I recommend</em></span>}
            intro="Strategy, leadership, selling, money, persuasion, mindset and deals. The Art of War and the Bible are the two I would put in anyone's hands first."
            action={<Link href="/reading" className="btn">Why each one is on the shelf</Link>}
          />
          <Shelf full={false} headingLevel={3} />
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

      <LetterCta placement="life-band" tone="signal" />
    </>
  );
}
