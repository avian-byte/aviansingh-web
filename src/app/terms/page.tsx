import { LegalPage } from '@/components/Legal';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Terms of use', description: 'Terms of use for aviansingh.com.', path: '/terms' });

export default function Terms() {
  return (
    <LegalPage title="Terms of use" path="/terms" updated="December 12, 2026">
      <p>By using aviansingh.com you agree to these terms.</p>
      <h2>General information, not advice</h2>
      <p>Everything on this site, including essays, playbooks, frameworks and newsletters, is general information and my personal perspective. It is not legal, tax, accounting, investment, financial, medical or other professional advice, and it does not create a client relationship. Take advice from a qualified professional before acting on anything here.</p>
      <h2>Not an offer</h2>
      <p>Nothing on this site is an offer or solicitation to buy or sell any security, or an offer of advisory or brokerage services. Westridge Holdings Inc. is a separate company; any engagement with it is on its own written terms.</p>
      <h2>Credentials</h2>
      <p>Transaction credentials describe work done in the capacity stated, with the firm named in the footnote. They are not transactions of this site or of Westridge unless stated.</p>
      <h2>Health and training content</h2>
      <p>Training and performance content is general and based on public guidelines. Speak to a physician or qualified professional before starting a new exercise programme.</p>
      <h2>Your use of the content</h2>
      <p>You may share links and quote short passages with credit. You may share the playbook PDFs unchanged with credit. Everything else, including the brand, design and portraits, is © 2026 Avian Singh.</p>
      <h2>Links</h2>
      <p>Links to other sites are for convenience. I am not responsible for their content.</p>
      <h2>Liability</h2>
      <p>To the extent permitted by law, I am not liable for any loss arising from use of this site or reliance on its content.</p>
      <h2>Law</h2>
      <p>These terms are governed by the laws of Ontario and the federal laws of Canada that apply there.</p>
      <p className="note">Draft for review by counsel before launch (docs/COMPLIANCE.md).</p>
    </LegalPage>
  );
}
