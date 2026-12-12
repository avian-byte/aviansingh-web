import Image from 'next/image';
import Link from 'next/link';
import { EssayList, Photo, Portrait, PlaybookCover, ProofBar, SectionHead, Ventures } from '@/components/blocks';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { TrackedLink } from '@/components/TrackedLink';
import { essaysByPillar, getEssays, getPlaybooks } from '@/lib/content';
import { PILLARS } from '@/lib/pillars';
import { pageMeta } from '@/lib/seo';
import { TestimonialBand } from '@/components/Testimonials';
import { PHOTOS, PORTRAIT, SITE } from '@/lib/site';

export const metadata = pageMeta({ title: `Avian Singh: ${SITE.promise}`, description: SITE.description, path: '/' });

export default function Home() {
  const essays = getEssays();
  const featured = essays.filter((e) => e.featured).slice(0, 4);
  const playbooks = getPlaybooks();
  return (
    <>
      <section className="hero night" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="stack-lg" style={{ paddingBottom: 'clamp(2rem,5vw,4rem)' }}>
            <p className="hero-badge">
              <Image src={PORTRAIT.hero.src} alt="" width={56} height={70} sizes="56px" />
              <span className="eyebrow">Avian Singh · Toronto</span>
            </p>
            <h1 id="hero-title" className="hero-title">
              Build the team. Close the deal. <span className="hl">Show the work.</span>
            </h1>
            <p className="hero-sub">Dealmaker · Operator · Founder &amp; CEO, Westridge Holdings</p>
            <p className="lead">
              I&apos;ve consulted on 100+ businesses on growth and strategy. I advise on acquisitions and dispositions across businesses and commercial real estate. I built the 13-person team behind $3B+ in sales volume.
              Everything I learn doing it, I write down here. Free.
            </p>
            <div style={{ maxWidth: 560 }}>
              <p className="small" style={{ fontWeight: 700, marginBottom: '0.6rem' }}>
                Get <Link href="/newsletter" className="link">The Close</Link>: one lesson from the work, every other Sunday.
              </p>
              <NewsletterForm id="hero" placement="home-hero" compact />
            </div>
            <div className="btn-row">
              <TrackedLink href="/work-with-avian" cta="work-with" placement="home-hero" className="btn btn-ghost">
                Work with Avian
              </TrackedLink>
              <TrackedLink href="/start-here" cta="start-here" placement="home-hero" className="btn btn-ghost">
                New here? Start here
              </TrackedLink>
            </div>
          </div>
          <Portrait priority sizes="(min-width: 1280px) 500px, (min-width: 960px) 40vw, 92vw" caption={<><span>Avian Singh</span><span>Founder &amp; CEO, Westridge Holdings</span></>} />
        </div>
      </section>

      <section className="night section-tight" aria-labelledby="proof-title">
        <div className="wrap">
          <h2 id="proof-title" className="eyebrow" style={{ marginBottom: '1.5rem' }}>
            The record, in numbers
          </h2>
          <ProofBar />
          <p style={{ marginTop: '1.5rem' }}>
            <Link href="/track-record" className="link arrow">
              The full track record
            </Link>
          </p>
        </div>
      </section>

      {/* Testimonial slot: renders only consented records from content/proof.json. */}
      <TestimonialBand />
      <section className="section" aria-labelledby="why-title">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">Why follow</p>
            <h2 id="why-title" className="h2">Written from inside the work, <em>not about it.</em></h2>
          </div>
          <div className="grid g2">
            {[
              ['Real numbers, no inflation', 'Every figure here is verified, and every credential says in what capacity the work was done. Nothing is rounded up.'],
              ['A closer, not a commentator', '100+ businesses consulted on, deals on both sides of the table, and a firm I am building in public while doing the job.'],
              ['Systems you can use on Monday', 'Playbooks, frameworks and checklists. Motivation is cheap; methods are not.'],
              ['One standard, every part of life', 'Training, coaching athletes since 2020, family, reading. The same discipline that closes deals.'],
            ].map(([t, d]) => (
              <div key={t} className="stack rule-top" style={{ paddingTop: '1rem' }}>
                <h3 className="h3">{t}</h3>
                <p className="muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section chalk" aria-labelledby="playbooks-title">
        <div className="wrap">
          <SectionHead
            eyebrow="Free playbooks"
            title={<span id="playbooks-title">Take the system. It&apos;s free.</span>}
            intro="One playbook per pillar. Read online, or take the PDF."
            action={<Link href="/playbooks" className="btn btn-ghost">All playbooks</Link>}
          />
          <div className="grid g4">
            {playbooks.map((p) => (
              <PlaybookCover key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pillars-title">
        <div className="wrap">
          <SectionHead eyebrow="What I write about" title={<span id="pillars-title">Five pillars. One standard.</span>} />
          <div className="grid g3">
            {PILLARS.map((p) => {
              const latest = essaysByPillar(p.slug)[0];
              return (
                <Link key={p.slug} href={`/topics/${p.slug}`} className="card">
                  <p className="meta">{p.name}</p>
                  <h3 className="h3">{p.promise}</h3>
                  {latest ? <p>Latest: {latest.title}</p> : <p>{p.intro}</p>}
                  <span className="go arrow">Explore {p.short.toLowerCase()}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section chalk" aria-labelledby="ventures-title">
        <div className="wrap">
          <SectionHead
            eyebrow="The ventures"
            title={<span id="ventures-title">People come for the ideas. The ventures do the work.</span>}
            intro="Westridge handles deals. Alpha Training, my passion, handles coaching. Speaking and media I handle myself."
          />
          <Ventures />
        </div>
      </section>

      <section className="section night" aria-labelledby="life-title">
        <div className="wrap split">
          <div className="stack-lg">
            <p className="eyebrow">Life</p>
            <h2 id="life-title" className="h2">The standard doesn&apos;t switch off <em>at six.</em></h2>
            <p className="lead">Training, the game I have played and coached for years, the books that sharpen the work, and the family it is all for. Alpha Training is my passion.</p>
            <p>
              <Link href="/life" className="btn">Inside the life</Link>
            </p>
          </div>
          <Photo {...PHOTOS.worldCupBowl} sizes="(min-width: 960px) 44vw, 92vw" />
        </div>
      </section>

      <section className="section" aria-labelledby="writing-title">
        <div className="wrap">
          <SectionHead eyebrow="Start reading" title={<span id="writing-title">Featured writing</span>} action={<Link href="/writing" className="btn btn-ghost">All writing</Link>} />
          <EssayList essays={featured} />
        </div>
      </section>

      <section className="signal section-tight" aria-labelledby="close-title">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">The Close</p>
            <h2 id="close-title" className="h2">One lesson from the work. Every other Sunday.</h2>
            <p>Deals, teams, building a firm, and the training to carry it. Choose what you want more of. Unsubscribe in one click.</p>
          </div>
          <NewsletterForm id="home-close" placement="home-band" />
        </div>
      </section>
    </>
  );
}
