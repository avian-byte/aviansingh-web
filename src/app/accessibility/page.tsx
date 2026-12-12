import { LegalPage } from '@/components/Legal';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Accessibility', description: 'Accessibility statement for aviansingh.com: WCAG 2.2 AA and AODA.', path: '/accessibility' });

export default function Accessibility() {
  return (
    <LegalPage title="Accessibility" path="/accessibility" updated="December 12, 2026">
      <p>I want this site to work for everyone. It is built to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA, in line with Ontario’s Accessibility for Ontarians with Disabilities Act (AODA).</p>
      <h2>What that means here</h2>
      <ul>
        <li>Text and controls meet AA colour contrast; the brand orange is never used for small text on light backgrounds.</li>
        <li>Every page works with a keyboard, with a visible focus outline and a skip link.</li>
        <li>Forms have visible labels, clear errors and work without JavaScript.</li>
        <li>Images have text alternatives; decorative images are hidden from screen readers.</li>
        <li>Motion is minimal and switched off when your system asks for reduced motion.</li>
        <li>Every release is tested automatically with axe at desktop and mobile sizes.</li>
      </ul>
      <h2>Known limits</h2>
      <p>PDF playbooks are tagged with a title and language but are not yet fully tagged for screen readers; every playbook is also published in full as an accessible web page.</p>
      <h2>Feedback</h2>
      <p>If something does not work for you, tell me through the <a href="/contact">contact page</a> and I will fix it or provide the content another way, usually within five business days.</p>
    </LegalPage>
  );
}
