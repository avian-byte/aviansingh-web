import Image from 'next/image';
import Link from 'next/link';
import { EssayList, Portrait, PlaybookCover, ProofBar, SectionHead, Ventures } from '@/components/blocks';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { TrackedLink } from '@/components/TrackedLink';
import { essaysByPillar, getEssays, getPlaybooks } from '@/lib/content';
import { PILLARS } from '@/lib/pillars';
import { pageMeta } from '@/lib/seo';
import { TestimonialBand } from '@/components/Testimonials';
import { PORTRAIT, SITE } from '@/lib/site';

export const metadata = pageMeta({ title: `Avian Singh: ${SITE.promise}`, description: SITE.description, path: '/' });

export default function Home() {
  const essays = getEssays();
  const featured = essays.filter((e) => e.featured).slice(0, 4);
  const playbooks = getPlaybooks();
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="stack-lg" style={{ paddingBottom: 'clamp(2rem,5vw,4rem)' }}>
            <p className="hero-badge">
              <Image src={PORTRAIT.colour.src} alt="" width={56} height={70} sizes="56px" />
              <span className="eyebrow">Avian Singh · Toronto</span>
            </p>
            <h1 id="hero-title" className="hero-title">
              Build the team. Close the deal. <span className="hl">Show the work.</span>
            </h1>
            <p className="lead">
              I&apos;m a dealmaker and operator. I&apos;ve led sales across $3B+ in transit and infrastructure, built a commercial team from zero, and I&apos;m building Westridge, the firm I founded, in public.
              Everything I learn, I write down here. Free.
            </p>
            <div style={{ maxWidth: 560 }}>
              <p className="small" style={{ fontWeight: 800, marginBottom: '0.6rem' }}>
                Get <Link href="/newsletter" className="link">The Close</Link>: one lesson from the work, every other Sunday.
              </p>
              <NewsletterForm id="hero" placement="home-hero" compact />
            </div>
            <div className="btn-row">
              <TrackedLink href="/start-here" cta="start-here" placement="home-hero" className="btn btn-ghost">
                New here? Start here
              </TrackedLink>
              <TrackedLink href="/work-with-avian" cta="work-with" placement="home-hero" className="btn btn-ghost">
                Work with Avian
              </TrackedLink>
            </div>
          </div>
          <Portrait priority caption={<><span>Avian Singh</span><span>Founder &amp; CEO, Westridge Holdings</span></>} />
        </div>
      </section>

      <section className="night section-tight" aria-labelledby="proof-title">
        <div className="wrap">
          <h2 id="proof-title" className="eyebrow" style={{ marginBottom: '1.5rem' }}>
            The record, footnoted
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
            <h2 id="why-title" className="h2">Written from inside the work, not about it.</h2>
          </div>
          <div className="grid g2">
            {[
              ['Real numbers, footnoted', 'Every figure here is verified, and every borrowed credential says where the work was done.'],
              ['An operator, not a commentator', 'I am building a firm in public while doing the job. You see the systems and the decisions as they happen.'],
              ['Systems you can use on Monday', 'Playbooks, frameworks and checklists. Motivation is cheap; methods are not.'],
              ['High performance as a practice', 'A coach of athletes since 2020, applying the same standard to teams and to myself.'],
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
            intro="Westridge handles deals. Alpha Training handles coaching. Speaking and media I handle myself."
          />
          <Ventures />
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
