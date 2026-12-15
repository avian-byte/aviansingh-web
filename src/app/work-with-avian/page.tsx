import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { LeadForm } from '@/components/forms/LeadForm';
import { TrackedLink } from '@/components/TrackedLink';
import { pageMeta } from '@/lib/seo';
import { SectionHead, Ventures } from '@/components/blocks';
import { WESTRIDGE, westridgeUrl } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Work with Avian: deals, consulting, speaking, coaching, partnerships',
  description: 'One page, five paths. Business acquisitions, exits and capital strategy go to Westridge Holdings; growth and strategy consulting, speaking and media, Alpha Training coaching and brand partnerships come to Avian Singh.',
  path: '/work-with-avian',
});

const PATHS = [
  { n: '01', id: 'deals', title: 'Business deals and capital strategy', who: 'Owners, acquirers, investors, capital partners', text: 'Since 2020 I have advised through Westridge on capital placement (acquisitions) and exits across private businesses and commercial real estate, often where the two overlap. Enquiries are handled by Westridge Holdings, confidentially and under its own engagement terms. Deal details are never collected on this site, and this is not a real estate brokerage service: no property listings.' },
  { n: '02', id: 'consulting', title: 'Growth, strategy and commercial systems', who: 'Founders, CEOs, owners, sales leaders', text: 'I have consulted on 100+ businesses across industries on growth and strategy. Sales-team builds, pipeline and forecasting systems, market entry, commercial operating rhythm. Tell me what you are building.' },
  { n: '03', id: 'speaking', title: 'Speaking, podcasts and media', who: 'Event organisers, hosts, journalists', text: 'Keynotes, panels, workshops, interviews. Topics, formats, one-sheet and bios on the speaking page.' },
  { n: '04', id: 'coaching', title: 'Coaching and performance', who: 'Parents of athletes, adult athletes', text: 'Soccer performance coaching with Alpha Training, my passion: physical, technical and mental performance as one system.' },
  { n: '05', id: 'partnership', title: 'Partnerships and brands', who: 'Brands, firms, collaborators', text: 'Collaborations that fit the work and the standard. Tell me what you have in mind.' },
] as const;

export default function WorkWith() {
  return (
    <>
      <section className="section-tight">
        <div className="wrap stack-lg">
          <Breadcrumbs items={[{ name: 'Work with Avian', path: '/work-with-avian' }]} />
          <p className="eyebrow">Work with Avian</p>
          <h1 className="h1">Five ways to work together. <em>Pick yours.</em></h1>
          <p className="lead">The ideas are free on this site. When you want them applied, each kind of work has one clear home.</p>
        </div>
      </section>
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ borderTop: '2px solid var(--ink)' }}>
          {PATHS.map((p) => (
            <div key={p.id} className="route" id={`path-${p.id}`}>
              <span className="n" aria-hidden="true">{p.n}</span>
              <div className="stack">
                <h2 className="h3">{p.title}</h2>
                <p className="small" style={{ fontWeight: 700 }}>For: {p.who}</p>
                <p className="muted">{p.text}</p>
              </div>
              <div>
                {p.id === 'deals' ? (
                  <TrackedLink href={westridgeUrl(WESTRIDGE.contactPath, 'work-with-deals')} cta="westridge-deals" placement="work-with" className="btn" external testId="route-deals">
                    Go to Westridge
                  </TrackedLink>
                ) : p.id === 'speaking' ? (
                  <TrackedLink href="/speaking#request" cta="route-speaking" placement="work-with" className="btn" testId="route-speaking">Request Avian</TrackedLink>
                ) : p.id === 'coaching' ? (
                  <TrackedLink href="/coaching#enquire" cta="route-coaching" placement="work-with" className="btn" testId="route-coaching">Coaching enquiry</TrackedLink>
                ) : (
                  <a href={`#${p.id}`} className="btn" data-testid={`route-${p.id}`}>
                    {p.id === 'consulting' ? 'Start an enquiry' : 'Propose a partnership'}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section-tight" aria-labelledby="ventures-title">
        <div className="wrap">
          <SectionHead eyebrow="The ventures" title={<span id="ventures-title">Where the work happens</span>} intro="Deals run through Westridge. Coaching runs through Alpha Training." />
          <Ventures />
        </div>
      </section>
      <section className="section chalk" id="consulting">
        <div className="wrap split">
          <div className="stack-lg">
            <p className="eyebrow">Path 02</p>
            <h2 className="h2">Consulting enquiry: growth, strategy and commercial systems</h2>
            <p className="lead">What are you building, where is it stuck, and by when does it need to work? I reply personally to every enquiry that fits.</p>
            <p className="small muted">
              Not sure where to start? The free <Link className="link" href="/playbooks/building-a-sales-team-from-zero">sales-team playbook</Link> covers the first ten seats.
            </p>
          </div>
          <LeadForm
            kind="consulting"
            submitLabel="Send the enquiry"
            fields={[
              { name: 'name', label: 'Your name', required: true, autoComplete: 'name' },
              { name: 'email', label: 'Work email', type: 'email', required: true, autoComplete: 'email' },
              { name: 'company', label: 'Company', required: true, autoComplete: 'organization' },
              { name: 'role', label: 'Your role', autoComplete: 'organization-title' },
              { name: 'team_size', label: 'Current sales team size', type: 'select', options: ['Just me', '2–5', '6–15', '16+'] },
              { name: 'need', label: 'What do you need?', type: 'select', required: true, options: ['Growth strategy', 'Build a sales team from zero', 'Fix a pipeline or forecast', 'Enter a new market', 'Commercial operating rhythm', 'Workshop for my team', 'Something else'] },
              { name: 'timing', label: 'Timing', type: 'select', options: ['Now', 'Within 3 months', '3–12 months', 'Exploring'] },
              { name: 'message', label: 'What are you building, and where is it stuck?', type: 'textarea', required: true },
            ]}
          />
        </div>
      </section>
      <section className="section" id="partnership">
        <div className="wrap split">
          <div className="stack-lg">
            <p className="eyebrow">Path 05</p>
            <h2 className="h2">Partnerships and brands</h2>
            <p className="lead">I work with partners whose standard matches the work. No paid endorsements of products I do not use.</p>
          </div>
          <LeadForm
            kind="partnership"
            submitLabel="Send the proposal"
            fields={[
              { name: 'name', label: 'Your name', required: true, autoComplete: 'name' },
              { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
              { name: 'company', label: 'Organisation', required: true, autoComplete: 'organization' },
              { name: 'type', label: 'Type of partnership', type: 'select', options: ['Content collaboration', 'Event or community', 'Brand partnership', 'Hiring or joining a venture', 'Other'] },
              { name: 'message', label: 'What do you have in mind?', type: 'textarea', required: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
