import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Photo, Portrait, SectionHead } from '@/components/blocks';
import { JsonLd } from '@/components/JsonLd';
import { BIOS } from '@/lib/bios';
import { ADVISORY, CAREER, CREDENTIAL_NOTE } from '@/lib/proof';
import { PRINCIPLES } from '@/lib/life';
import { pageMeta, profilePageJsonLd } from '@/lib/seo';
import { PHOTOS, WESTRIDGE, westridgeUrl } from '@/lib/site';

export const metadata = pageMeta({ title: 'About Avian Singh', description: BIOS.short, path: '/about', type: 'profile' });

export default function About() {
  return (
    <>
      <JsonLd data={profilePageJsonLd()} />
      <section className="section-tight">
        <div className="wrap split rev">
          <div className="stack-lg">
            <Breadcrumbs items={[{ name: 'About', path: '/about' }]} />
            <p className="eyebrow">About</p>
            <h1 className="h1">I build teams, close deals <em>and write down how.</em></h1>
            <p className="lead">I&apos;m Avian Singh, a Toronto dealmaker and operator. I am the Founder &amp; CEO of Westridge Holdings, Manager, National &amp; Key Accounts at Schindler, and the founder of Alpha Training.</p>
            <div className="prose">
              <p>My work sits in commercial real estate, businesses and capital, and sometimes the infrastructure underneath them. I have consulted on more than 100 businesses, in all kinds of fields, on growth and strategy. I advise on transactions: capital placement, which means acquisitions, and dispositions, mainly involving businesses and commercial real estate and often where the two overlap.</p>
              <p>I started at G+D, where I became the youngest Senior Account Executive in the role, managing TD, PC Financial and American Express. As Director of Sales I led an infrastructure company&apos;s North American market entry and built a 13-person team that generated more than $3 billion in sales volume on major Toronto transit and infrastructure projects. As strategic advisor to a $1B+ real estate and investment group I built a commercial function from zero to more than ten people and a $1.2 billion pipeline, and closed a CA$40 million retail plaza acquisition with a public REIT.<sup className="fnref"><a href="#fn-about">*</a></sup></p>
              <p>
                Now I am building <a href={westridgeUrl('', 'about')}>Westridge</a>, the firm I founded, and doing it in public. And <Link href="/coaching">Alpha Training</Link> is my passion: since 2020 I have coached young athletes through it, and it has taught me as much about leading adults as anything in business.
              </p>
              <p>This site is where I write it all down: the systems, the deals (in principle, never the client), and the training it takes to carry both.</p>
            </div>
            <p className="fn-light" id="fn-about">* {CREDENTIAL_NOTE}</p>
          </div>
          <Portrait priority kind="studio" sizes="(min-width: 1280px) 460px, (min-width: 960px) 36vw, 92vw" />
        </div>
      </section>
      <section className="section chalk">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">Timeline</p>
            <h2 className="h2">The path so far</h2>
            <p className="muted">
              The numbers, with context: <Link className="link" href="/track-record">track record</Link>.
            </p>
          </div>
          <ol className="timeline">
            <li>
              <p className="when">Across the career</p>
              <h3 className="h3">Consulting and transaction advisory</h3>
              <p className="muted" style={{ marginTop: '0.35rem' }}>{ADVISORY.consulting} {ADVISORY.transactions}</p>
            </li>
            {CAREER.map((c) => (
              <li key={c.org}>
                <p className="when">{c.when}</p>
                <h3 className="h3">
                  {c.role} · {c.org}
                </h3>
                {c.points.length ? <p className="muted" style={{ marginTop: '0.35rem' }}>{c.points[0]}</p> : null}
              </li>
            ))}
            <li>
              <p className="when">2020–present</p>
              <h3 className="h3">Founder and coach · Alpha Training</h3>
              <p className="muted" style={{ marginTop: '0.35rem' }}>Soccer performance coaching, grown entirely by referral.</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Values" title="How I work" intro="You learn more about someone from what they will not tolerate than from a list of nice words." />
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
      <section className="section night" aria-labelledby="life-title">
        <div className="wrap split">
          <div className="stack-lg">
            <p className="eyebrow">Life &amp; interests</p>
            <h2 id="life-title" className="h2">Outside the work</h2>
            <div className="prose" style={{ color: 'var(--paper)' }}>
              <p>I train, I watch and coach the game I have played for years, and I pay more attention than is reasonable to well-made clothes and good design.</p>
              <p>Alpha Training is my passion. The standard I hold athletes to is the one I hold myself to.</p>
              <p>
                <Link href="/life" style={{ color: 'var(--signal)' }}>Inside the life: training, reading, principles</Link>
              </p>
            </div>
          </div>
          <div className="photo-pair">
            <Photo {...PHOTOS.worldCupStands} sizes="(min-width: 960px) 26vw, 46vw" />
            <Photo {...PHOTOS.worldCupBowl} caption={undefined} sizes="(min-width: 960px) 26vw, 46vw" />
          </div>
        </div>
      </section>
      <section className="section-tight" aria-labelledby="family-title">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">Life</p>
            <h2 id="family-title" className="h2">Family and values</h2>
            <p className="muted">The values above start at home.</p>
          </div>
          {/* Used once, here, at Avian's direction (docs/COMPLIANCE.md P-22). Never in OG images or social templates. */}
          <Photo {...PHOTOS.family} className="family" sizes="260px" />
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap btn-row">
          <Link href="/work-with-avian" className="btn">Work with Avian</Link>
          <Link href="/speaking#kit" className="btn btn-ghost">Bios and headshots</Link>
          <a href={westridgeUrl('', 'about-footer')} className="btn btn-ghost">{WESTRIDGE.name}</a>
        </div>
      </section>
    </>
  );
}
