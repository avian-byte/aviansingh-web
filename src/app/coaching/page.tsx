import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Photo, SectionHead } from '@/components/blocks';
import { CoachingClip } from '@/components/CoachingClip';
import { FIELD_PHOTO, FLAGS } from '@/lib/flags';
import { LeadForm } from '@/components/forms/LeadForm';
import { ALPHA } from '@/lib/proof';
import { pageMeta } from '@/lib/seo';
import { TestimonialBand } from '@/components/Testimonials';

export const metadata = pageMeta({
  title: 'Coaching: Alpha Training soccer performance',
  description: 'Alpha Training, Avian Singh’s passion, founded in 2020: soccer performance coaching in the Greater Toronto Area. Physical, technical and mental performance trained as one system, ages 8 to advanced competitive.',
  path: '/coaching',
});

export default function Coaching() {
  return (
    <>
      <section className="section-tight">
        <div className="wrap stack-lg">
          <Breadcrumbs items={[{ name: 'Coaching', path: '/coaching' }]} />
          <p className="eyebrow">High performance · {ALPHA.name}</p>
          <h1 className="h1">Train the whole athlete. <em>Body, skill and mind, as one system.</em></h1>
          <p className="lead">
            {ALPHA.passion} I founded it in {ALPHA.since}, and it has grown entirely by referral. I coach athletes from age 8 through advanced competitive levels in the Greater Toronto Area.
          </p>
          <div className="btn-row">
            <a href="#enquire" className="btn">Enquire about coaching</a>
          </div>
        </div>
      </section>
      <section className="section night">
        <div className="wrap">
          <SectionHead eyebrow="Alpha Training" title="What it is" />
          <ul className="grid g3" style={{ listStyle: 'none' }}>
            {ALPHA.facts.map((f) => (
              <li key={f} className="rule-top" style={{ paddingTop: '1rem' }}>
                <p>{f}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {FLAGS.coachingVideo ? (
        <section className="section-tight" aria-labelledby="session-title">
          <div className="wrap split">
            <div className="stack">
              <p className="eyebrow">Inside a session</p>
              <h2 id="session-title" className="h2">Small group. Full attention.</h2>
              <p className="muted">A group floor drill: every athlete coached in real time, the exercise adjusted as I watch.</p>
            </div>
            <CoachingClip caption="An Alpha Training small-group session." />
          </div>
        </section>
      ) : null}
      {/* Field photo with two athletes: hidden until parents' written consent is recorded (COMPLIANCE P-20). */}
      {FLAGS.coachingFieldPhoto ? (
        <section className="section-tight chalk">
          <div className="wrap">
            <Photo {...FIELD_PHOTO} className="family" sizes="(min-width: 960px) 30vw, 92vw" />
          </div>
        </section>
      ) : null}
      <section className="section">
        <div className="wrap split">
          <div className="stack">
            <p className="eyebrow">How it works</p>
            <h2 className="h2">Find what is actually limiting progress. Then train that.</h2>
          </div>
          <div className="prose">
            <p>Every athlete starts with an assessment of how they move, how they think and how they respond under pressure. The limit is rarely where it first appears: a player who looks slow may be reading the game late.</p>
            <p>Sessions are individual or small-group: movement, speed and acceleration, agility, coordination, conditioning, strength and soccer performance. I watch constantly and change the exercise, the progression or the intensity as I see what is happening.</p>
            <p>Confidence, accountability and the response to mistakes are coached as deliberately as speed. Parents get clear development priorities and regular progress updates.</p>
            <p>
              The thinking behind it: <Link href="/writing/what-coaching-young-athletes-teaches-about-coaching-adults">What coaching young athletes teaches about coaching adults</Link>.
            </p>
          </div>
        </div>
      </section>
      {/* Testimonial slot: renders only consented records from content/proof.json. */}
      <TestimonialBand context="performance" />
      <section className="section chalk" id="enquire">
        <div className="wrap split">
          <div className="stack-lg">
            <p className="eyebrow">Enquire</p>
            <h2 className="h2">Coaching enquiry</h2>
            <p className="lead">For parents and guardians of athletes under 18, and for adult athletes. Space is limited and new athletes usually come by referral, so tell me a little about the athlete and their goals.</p>
            <p className="small muted">Please do not include the athlete’s name, health or medical information in this form. We will talk about that directly, with a parent or guardian, if we work together.</p>
          </div>
          <LeadForm
            kind="coaching"
            submitLabel="Send the enquiry"
            fields={[
              { name: 'name', label: 'Your name (parent or guardian, or adult athlete)', required: true, autoComplete: 'name' },
              { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
              { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
              { name: 'age_band', label: 'Athlete age', type: 'select', required: true, options: ['8–11', '12–14', '15–18', '18+'] },
              { name: 'level', label: 'Current level', type: 'select', required: true, options: ['Recreational', 'Competitive / rep', 'Academy / high performance', 'University or professional pathway'] },
              { name: 'focus', label: 'Main focus', type: 'select', options: ['Speed and acceleration', 'Strength and conditioning', 'Technical', 'Mental performance', 'All of it'] },
              { name: 'format', label: 'Preferred format', type: 'select', options: ['One-to-one', 'Small group', 'Not sure'] },
              { name: 'area', label: 'Area of the GTA', placeholder: 'e.g. Etobicoke, Mississauga' },
              { name: 'message', label: 'Goals for the next season', type: 'textarea' },
            ]}
          />
        </div>
      </section>
    </>
  );
}
