import { TrackedLink } from './TrackedLink';
import { LETTER } from '@/lib/site';

/**
 * The single newsletter call to action. The Close is on hold (FLAGS.theClose); the Westridge Letter, published by the
 * firm Avian founded, is the one newsletter. Sign-up and consent happen on the Westridge site, so this site collects
 * no email address for it.
 */
export function LetterCta({ placement, title = 'One newsletter. The Westridge Letter.', tone = 'night', headingId }: { placement: string; title?: string; tone?: 'night' | 'signal'; headingId?: string }) {
  const id = headingId ?? `letter-${placement}`;
  return (
    <section className={tone === 'night' ? 'section night' : 'signal section-tight'} aria-labelledby={id}>
      <div className="wrap split">
        <div className="stack">
          <p className="eyebrow">The Westridge Letter</p>
          <h2 id={id} className="h2">{title}</h2>
          <p>Research and commentary on deals, private businesses and commercial real estate from Westridge Holdings, the firm I founded. Free, double opt-in, unsubscribe in one click.</p>
        </div>
        <div className="stack" style={{ alignSelf: 'center' }}>
          <p>
            <TrackedLink href={LETTER.url(placement)} cta="westridge-letter" placement={placement} className="btn" external testId={`letter-${placement}`}>
              Get The Westridge Letter
            </TrackedLink>
          </p>
          <p className="small muted">You subscribe on the Westridge site.</p>
        </div>
      </div>
    </section>
  );
}
