import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Unsubscribe', description: 'Unsubscribe from The Close.', path: '/newsletter/unsubscribe', noindex: true });

const DONE: Record<string, string> = {
  unsubscribed: 'You are unsubscribed. No more issues will be sent. Sorry to see you go.',
  invalid: 'That link or address was not valid. Enter your address below.',
  error: 'Something went wrong. Please try again in a few minutes.',
  'rate-limited': 'Too many attempts. Please try again in a few minutes.',
};

export default async function Unsubscribe({ searchParams }: { searchParams: Promise<{ token?: string; status?: string }> }) {
  const { token, status } = await searchParams;
  return (
    <section className="section">
      <div className="wrap stack-lg" style={{ maxWidth: 680 }}>
        <p className="eyebrow">The Close</p>
        <h1 className="h1">Unsubscribe</h1>
        {status ? <p className="lead" role="status">{DONE[status] ?? DONE.error}</p> : null}
        {status === 'unsubscribed' ? null : token ? (
          <form action={`/api/newsletter/unsubscribe?token=${encodeURIComponent(token)}`} method="post" className="form">
            <p>One click and you will receive no more issues.</p>
            <div>
              <button className="btn" type="submit">Unsubscribe me</button>
            </div>
          </form>
        ) : (
          <form action="/api/newsletter/unsubscribe" method="post" className="form">
            <div className="field">
              <label htmlFor="unsub-email">Email address</label>
              <input id="unsub-email" className="input" type="email" name="email" required autoComplete="email" />
            </div>
            <div>
              <button className="btn" type="submit">Unsubscribe</button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
