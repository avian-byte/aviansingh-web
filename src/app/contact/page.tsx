import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { WestridgeHandoff } from '@/components/blocks';
import { LeadForm } from '@/components/forms/LeadForm';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({ title: 'Contact Avian Singh', description: 'Contact Avian Singh about speaking, media, coaching, consulting or partnerships. Deal enquiries go to Westridge Holdings.', path: '/contact' });

export default function Contact() {
  return (
    <section className="section-tight">
      <div className="wrap stack-lg">
        <Breadcrumbs items={[{ name: 'Contact', path: '/contact' }]} />
        <h1 className="h1">Contact</h1>
        <p className="lead">The fastest route is the form for what you need. Choose below; I read every message myself.</p>
        <div className="grid g4">
          <Link className="card" href="/speaking#request"><p className="meta">Speaking</p><h2 className="h3">Talks, panels, podcasts</h2><span className="go arrow">Request form</span></Link>
          <Link className="card" href="/coaching#enquire"><p className="meta">Coaching</p><h2 className="h3">Alpha Training</h2><span className="go arrow">Coaching enquiry</span></Link>
          <Link className="card" href="/work-with-avian#consulting"><p className="meta">Consulting</p><h2 className="h3">Sales teams and systems</h2><span className="go arrow">Consulting enquiry</span></Link>
          <Link className="card" href="/speaking#kit"><p className="meta">Media</p><h2 className="h3">Bios and headshots</h2><span className="go arrow">Media kit</span></Link>
        </div>
        <div className="split" style={{ marginTop: '2rem' }}>
          <div className="stack-lg">
            <WestridgeHandoff placement="contact" />
            <p className="small muted">
              Elsewhere: <a className="link" href={SITE.linkedin} rel="me noopener">LinkedIn</a>.
            </p>
          </div>
          <div className="stack">
            <h2 className="h2">Anything else</h2>
            <LeadForm
              kind="contact"
              submitLabel="Send"
              fields={[
                { name: 'name', label: 'Your name', required: true, autoComplete: 'name' },
                { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
                { name: 'topic', label: 'About', type: 'select', required: true, options: ['Speaking', 'Media', 'Coaching', 'Consulting', 'Partnership', 'Something else'] },
                { name: 'company', label: 'Organisation', autoComplete: 'organization' },
                { name: 'message', label: 'Message', type: 'textarea', required: true },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
