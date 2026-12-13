import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap stack-lg" style={{ maxWidth: 820 }}>
        <p className="eyebrow">404</p>
        <h1 className="hero-title">
          Not <span className="hl">here.</span>
        </h1>
        <p className="lead">That page does not exist, or it moved. These do:</p>
        <div className="btn-row">
          <Link href="/" className="btn">Home</Link>
          <Link href="/reading" className="btn btn-ghost">Reading list</Link>
          <Link href="/speaking" className="btn btn-ghost">Speaking</Link>
          <Link href="/#contact" className="btn btn-ghost">Contact</Link>
        </div>
      </div>
    </section>
  );
}
