import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { fmtDate, Portrait, ProofBar, SectionHead } from '@/components/blocks';
import { CopyBio } from '@/components/CopyBio';
import { LeadForm } from '@/components/forms/LeadForm';
import { BIOS, FORMATS, TOPICS } from '@/lib/bios';
import { getProof } from '@/lib/content';
import { pageMeta } from '@/lib/seo';
import { TestimonialBand } from '@/components/Testimonials';

export const metadata = pageMeta({
  title: 'Speaking: book Avian Singh for talks, panels and podcasts',
  description: 'Book Avian Singh: building sales teams from zero, market entry, closing multi-party deals, building a firm in public and high performance. Topics, formats, one-sheet and bio kits.',
  path: '/speaking',
});

export default function Speaking() {
  const talks = getProof().talks;
  const upcoming = talks.filter((t) => t.upcoming);
  const past = talks.filter((t) => !t.upcoming);
  return (
    <>
      <section className="section-tight">
        <div className="wrap split rev">
          <div className="stack-lg">
            <Breadcrumbs items={[{ name: 'Speaking', path: '/speaking' }]} />
            <p className="eyebrow">Speaking and media</p>
            <h1 className="h1">Talks that leave a room with a system, <em>not a slogan.</em></h1>
            <p className="lead">Keynotes, panels, fireside chats, workshops and podcasts on building sales teams, closing big deals, building a firm in public, and high performance.</p>
            <div className="btn-row">
              <a href="#request" className="btn">Request Avian</a>
              <a href="/speaking/one-sheet.pdf" className="btn btn-ghost">Download the one-sheet (PDF)</a>
            </div>
          </div>
          <Portrait priority sizes="(min-width: 960px) 36vw, 92vw" />
        </div>
      </section>
      <section className="night section-tight">
        <div className="wrap">
          <ProofBar />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Topics" title="Six talks, each built on the record" intro="Each can run as a keynote, a workshop or a conversation. Tailored to your audience on request." />
          <div className="grid g3">
            {TOPICS.map((t, i) => (
              <div key={t.title} className="card">
                <p className="meta">Talk {String(i + 1).padStart(2, '0')}</p>
                <h3 className="h3">{t.title}</h3>
                <p>{t.text}</p>
                <p className="small" style={{ marginTop: 'auto' }}>
                  <strong>Best for:</strong> {t.for}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-tight chalk">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">Formats</p>
            <h2 className="h2">How Avian can show up</h2>
          </div>
          <ul className="ticks">
            {FORMATS.filter((f) => f !== 'Other').map((f) => (
              <li key={f}>{f}</li>
            ))}
            <li>In person in Toronto and the GTA; travel and virtual on request.</li>
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Appearances" title="Upcoming and past" />
          {upcoming.length || past.length ? (
            <ul className="list">
              {[...upcoming, ...past].map((t) => (
                <li key={t.title + t.date} style={{ padding: '1rem 0' }}>
                  <strong>{t.title}</strong>, {t.event}, {t.city}, {fmtDate(t.date)} {t.url ? <a className="link" href={t.url}>Details</a> : null}
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty stack">
              <p style={{ fontWeight: 800 }}>No public talks are listed yet.</p>
              <p className="muted">This page lists only appearances that have happened or are confirmed. If you are planning an event, a podcast or a panel, the request form is below.</p>
            </div>
          )}
        </div>
      </section>
      {/* Testimonial slot: renders only consented records from content/proof.json. */}
      <TestimonialBand context="media" />
      <section className="section chalk" id="kit">
        <div className="wrap">
          <SectionHead eyebrow="Media kit" title="Bios and headshots" intro="Use any of these as written. Please keep the note with the long bio." />
          <div className="grid g2">
            <div className="stack">
              <CopyBio id="bio-one" label="One line" text={BIOS.oneLine} />
              <CopyBio id="bio-short" label="Short bio" text={BIOS.short} />
              <CopyBio id="bio-medium" label="Medium bio" text={BIOS.medium} />
            </div>
            <div className="stack">
              <CopyBio id="bio-long" label="Long bio" text={BIOS.long.join('\n\n')} />
              <div className="card">
                <p className="meta">Photos and logo</p>
                <ul className="ticks">
                  <li><a className="link" href="/people/avian-singh-office.jpg" download>Portrait, office, navy suit and tie (JPG, 832 × 1248)</a></li>
                  <li><a className="link" href="/people/avian-singh-studio.jpg" download>Studio headshot, landscape (JPG, 1248 × 832)</a></li>
                  <li><a className="link" href="/people/avian-singh-colour.jpg" download>Studio headshot, 4:5 crop (JPG, 960 × 1200)</a></li>
                  <li><a className="link" href="/people/avian-singh-bw.jpg" download>Black and white headshot (JPG, 960 × 1200)</a></li>
                  <li><a className="link" href="/brand/lockup-ink-on-paper.svg" download>Logo (SVG)</a></li>
                  <li><a className="link" href="/speaking/one-sheet.pdf">Speaker one-sheet (PDF)</a></li>
                </ul>
                <p className="small muted">Name: Avian Singh. Title: Founder &amp; CEO, Westridge Holdings. Based in Toronto.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="request">
        <div className="wrap split">
          <div className="stack-lg">
            <p className="eyebrow">Request</p>
            <h2 className="h2">Request Avian for your event or show</h2>
            <p className="lead">Tell me about the audience and what you want them to leave with. I reply personally, usually within two business days.</p>
            <p className="small muted">
              Press or interview request on a deadline? Use the same form and choose Podcast or interview. For deals, go to <Link className="link" href="/work-with-avian">Work with Avian</Link>.
            </p>
          </div>
          <LeadForm
            kind="speaking"
            submitLabel="Send the request"
            fields={[
              { name: 'name', label: 'Your name', required: true, autoComplete: 'name' },
              { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
              { name: 'company', label: 'Organisation or show', required: true, autoComplete: 'organization' },
              { name: 'format', label: 'Format', type: 'select', required: true, options: FORMATS },
              { name: 'topic', label: 'Topic', type: 'select', options: [...TOPICS.map((t) => t.title), 'Something else'] },
              { name: 'date', label: 'Date (or window)', placeholder: 'e.g. March 2027' },
              { name: 'location', label: 'Location', placeholder: 'City, or virtual' },
              { name: 'audience', label: 'Audience and size', placeholder: 'Who will be there, roughly how many' },
              { name: 'message', label: 'What should they leave with?', type: 'textarea', required: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
