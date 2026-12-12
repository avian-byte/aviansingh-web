import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Portrait, SectionHead } from '@/components/blocks';
import { JsonLd } from '@/components/JsonLd';
import { BIOS } from '@/lib/bios';
import { CAREER, TRICITY_FOOTNOTE } from '@/lib/proof';
import { pageMeta, profilePageJsonLd } from '@/lib/seo';
import { WESTRIDGE, westridgeUrl } from '@/lib/site';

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
            <h1 className="h1">I build teams, close deals and write down how.</h1>
            <p className="lead">I&apos;m Avian Singh, a Toronto dealmaker and operator. I am the Founder &amp; CEO of Westridge Holdings, Manager, National &amp; Key Accounts at Schindler, and the founder of Alpha Training.</p>
            <div className="prose">
              <p>My career has run through three rooms that do not usually share a person: enterprise financial services, transit and infrastructure, and real estate and investment. What connects them is the work I keep coming back to: building a commercial team where there was none, and getting complex deals with many parties across the line.</p>
              <p>I started at G+D, where I became the youngest Senior Account Executive in the role, managing TD, PC Financial and American Express. As Director of Sales at HUCON I led the company&apos;s North American market entry and built a 13-person team across more than $3 billion in sales volume. As strategic advisor to Billion Group I built a commercial function from zero to more than ten people and a $1.2 billion pipeline, and closed the CA$40 million Tricity Plaza acquisition with Plaza REIT.<sup className="fnref"><a href="#fn-about">*</a></sup></p>
              <p>
                Now I am building <a href={westridgeUrl('', 'about')}>Westridge</a>, the firm I founded, and doing it in public. Since 2020 I have also coached young athletes through <Link href="/coaching">Alpha Training</Link>, which has taught me as much about leading adults as anything in business.
              </p>
              <p>This site is where I write it all down: the systems, the deals (in principle, never the client), and the training it takes to carry both.</p>
            </div>
            <p className="fn-light" id="fn-about">* {TRICITY_FOOTNOTE}</p>
          </div>
          <Portrait priority kind="bw" sizes="(min-width: 960px) 36vw, 92vw" />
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
            {CAREER.map((c) => (
              <li key={c.org}>
                <p className="when">{c.when}</p>
                <h3 className="h3">
                  {c.role}, {c.org}
                </h3>
                {c.points.length ? <p className="muted" style={{ marginTop: '0.35rem' }}>{c.points[0]}</p> : null}
              </li>
            ))}
            <li>
              <p className="when">2020–present</p>
              <h3 className="h3">Founder and coach, Alpha Training</h3>
              <p className="muted" style={{ marginTop: '0.35rem' }}>Soccer performance coaching, grown entirely by referral.</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Values" title="How I work" intro="You learn more about someone from what they will not tolerate than from a list of nice words." />
          <div className="grid g4">
            {[
              ['Effort over excuses', 'Failure is part of anything worth doing. Not trying is the problem.'],
              ['Say it, then do it', 'If something changes, I say so first. The story never changes later.'],
              ['Stand up for people', 'How someone treats those with less power in the room is who they are.'],
              ['Tell me I can’t', 'I take it as a starting point.'],
            ].map(([t, d]) => (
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
      <section className="section night">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">Life &amp; interests</p>
            <h2 className="h2">Outside the work</h2>
          </div>
          <div className="prose" style={{ color: 'var(--paper)' }}>
            <p>Family comes first, and I keep them out of the content on purpose.</p>
            <p>Outside work you will find me training, around the game I have played and coached for years, and paying more attention than is reasonable to well-made clothes and good design.</p>
            <p>
              <Link href="/now" style={{ color: 'var(--signal)' }}>What I am focused on now</Link>
            </p>
          </div>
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
