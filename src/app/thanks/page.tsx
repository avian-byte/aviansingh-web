import Link from 'next/link';
import { getPlaybook } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Thank you', description: 'Thank you.', path: '/thanks', noindex: true });

export default async function Thanks({ searchParams }: { searchParams: Promise<{ form?: string; playbook?: string; reason?: string }> }) {
  const { form, playbook, reason } = await searchParams;
  const pb = playbook ? getPlaybook(playbook) : undefined;
  if (form === 'error')
    return (
      <section className="section">
        <div className="wrap stack-lg" style={{ maxWidth: 760 }}>
          <h1 className="h1">That did not go through.</h1>
          <p className="lead" role="alert">{reason ? reason.slice(0, 200) : 'Please go back and try again.'}</p>
          <Link href="/contact" className="btn">Back to contact</Link>
        </div>
      </section>
    );
  return (
    <section className="section">
      <div className="wrap stack-lg" style={{ maxWidth: 760 }}>
        <p className="eyebrow">Thank you</p>
        {form === 'playbook' && pb ? (
          <>
            <h1 className="h1">Your playbook is ready.</h1>
            <p className="lead">Download it now. A copy is also on its way to your inbox.</p>
            <div className="btn-row">
              <a className="btn" href={`/playbooks/${pb.slug}/pdf`} data-testid="thanks-pdf">Download {pb.title} (PDF)</a>
              <Link className="btn btn-ghost" href={`/playbooks/${pb.slug}`}>Read it online</Link>
            </div>
          </>
        ) : form === 'newsletter' ? (
          <>
            <h1 className="h1">Check your inbox.</h1>
            <p className="lead">One email asks you to confirm your subscription to The Close. Nothing is sent until you click it.</p>
          </>
        ) : (
          <>
            <h1 className="h1">Message received.</h1>
            <p className="lead">I read every message myself and usually reply within two business days.</p>
          </>
        )}
        <p>
          <Link href="/start-here" className="link arrow">While you wait: start here</Link>
        </p>
      </div>
    </section>
  );
}
