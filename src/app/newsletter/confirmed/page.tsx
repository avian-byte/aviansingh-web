import Link from 'next/link';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Subscription', description: 'The Close subscription status.', path: '/newsletter/confirmed', noindex: true });

const COPY: Record<string, [string, string]> = {
  confirmed: ['You are in.', 'Welcome to The Close. A welcome email is on its way with three pieces to start with.'],
  'already-confirmed': ['You were already subscribed.', 'Nothing else to do. The next issue comes on a Sunday.'],
  invalid: ['That link has expired or is not valid.', 'Confirmation links last 72 hours. Subscribe again and use the newest email.'],
  error: ['Something went wrong on our side.', 'Your subscription was not completed. Please try again in a few minutes.'],
};

export default async function Confirmed({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const s = (await searchParams).status ?? 'invalid';
  const [h, p] = COPY[s] ?? COPY.invalid!;
  return (
    <section className="section">
      <div className="wrap stack-lg" style={{ maxWidth: 760 }}>
        <p className="eyebrow">The Close</p>
        <h1 className="h1">{h}</h1>
        <p className="lead">{p}</p>
        <div className="btn-row">
          <Link href="/start-here" className="btn">Start here</Link>
          {s === 'invalid' || s === 'error' ? <Link href="/newsletter" className="btn btn-ghost">Subscribe again</Link> : <Link href="/playbooks" className="btn btn-ghost">Free playbooks</Link>}
        </div>
      </div>
    </section>
  );
}
