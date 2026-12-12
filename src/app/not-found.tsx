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
          <Link href="/start-here" className="btn">Start here</Link>
          <Link href="/writing" className="btn btn-ghost">Writing</Link>
          <Link href="/playbooks" className="btn btn-ghost">Free playbooks</Link>
          <Link href="/work-with-avian" className="btn btn-ghost">Work with Avian</Link>
        </div>
      </div>
    </section>
  );
}
