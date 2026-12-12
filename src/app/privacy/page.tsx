import { LegalPage } from '@/components/Legal';
import { pageMeta } from '@/lib/seo';
import { SITE, addressLines } from '@/lib/site';

export const metadata = pageMeta({ title: 'Privacy policy', description: 'How aviansingh.com collects, uses and protects personal information, under PIPEDA and CASL.', path: '/privacy' });

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy" path="/privacy" updated="December 12, 2026">
      <p>This policy explains how Avian Singh (“I”, “me”) handles personal information collected through aviansingh.com. It is written to meet Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA) and Canada’s Anti-Spam Legislation (CASL).</p>
      <h2>Who is responsible</h2>
      <p>Avian Singh is responsible for personal information collected on this site and acts as its privacy contact. Write through the <a href="/contact">contact page</a> or to: {['Avian Singh', ...addressLines()].join(', ')}, Canada.</p>
      <p>This site is separate from Westridge Holdings Inc. Enquiries you send to Westridge through its own website are governed by Westridge’s privacy policy.</p>
      <h2>What I collect, and why</h2>
      <ul>
        <li><strong>Forms</strong> (speaking, media, coaching, consulting, partnerships, contact, playbook requests): your name, email and anything you choose to write, plus the page you sent it from. Used to reply to your request and keep a record of it.</li>
        <li><strong>The Close</strong> (newsletter): your email, the pillars you chose, and a consent record (when you asked, when you confirmed, the page, the consent wording you saw, and a one-way hash of your IP address, never the address itself). Used to send the newsletter you asked for.</li>
        <li><strong>Coaching enquiries</strong>: a parent or guardian’s contact details and the athlete’s age band and level. Please do not send an athlete’s name or health information through the form.</li>
        <li><strong>Attribution cookie</strong>: one first-party cookie (<code>wr_attr</code>, 90 days) that stores the campaign tags and referring site of your first visit, so I know which channels work. No identifier, nothing personal.</li>
        <li><strong>Analytics</strong>: Vercel Web Analytics, which is cookieless and does not identify you. Counts pages and a few events (for example, that a form was submitted, never what it said).</li>
      </ul>
      <h2>Consent</h2>
      <p>Every form asks for your consent to use the information to reply. The Close uses double opt-in: you get one email asking you to confirm, and nothing more unless you click it. You can withdraw consent at any time with the unsubscribe link in every email or through the <a href="/newsletter/unsubscribe">unsubscribe page</a>.</p>
      <h2>Where it is stored, and who processes it</h2>
      <ul>
        <li>Vercel (hosting and analytics). Until the CRM connection is switched on, form submissions are also recorded in the hosting provider’s server logs so that no request is lost.</li>
        <li>Attio (customer relationship management), once connected.</li>
        <li>Resend (email delivery and the newsletter list), once the sending domain is verified.</li>
      </ul>
      <p>These providers may store information outside Canada, including in the United States, where it may be accessible to authorities under local law. Each is bound by its own terms to protect it.</p>
      <h2>What I never do</h2>
      <p>Sell or rent personal information, add you to any list you did not ask for, or share your information with Westridge Holdings or anyone else without your consent. The Close and Westridge’s newsletter are separate lists with separate consents.</p>
      <h2>How long I keep it</h2>
      <p>Enquiries: up to two years after the last contact, unless we work together. Newsletter consent records: as long as you are subscribed, and for three years after you unsubscribe as proof of consent. Then deleted.</p>
      <h2>Your rights</h2>
      <p>You may ask to see, correct or delete the personal information I hold about you through the <a href="/contact">contact page</a>. I will reply within 30 days. If you are not satisfied, you may contact the Office of the Privacy Commissioner of Canada.</p>
      <p className="note">This policy is a draft for review by counsel before launch (docs/COMPLIANCE.md). {SITE.name}.</p>
    </LegalPage>
  );
}
