'use client';
import Link from 'next/link';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="section">
      <div className="wrap stack-lg" style={{ maxWidth: 760 }}>
        <p className="eyebrow">Something broke</p>
        <h1 className="h1">That page failed to load.</h1>
        <p className="lead">It is on my side, not yours. Try again, or head somewhere that works.</p>
        <div className="btn-row">
          <button className="btn" onClick={() => reset()}>Try again</button>
          <Link href="/" className="btn btn-ghost">Home</Link>
        </div>
      </div>
    </section>
  );
}
