import Link from 'next/link';
import { PILLARS } from '@/lib/pillars';
import { SITE, WESTRIDGE, addressLines, westridgeUrl } from '@/lib/site';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer-word" aria-hidden="true">
          Avian<span>/</span>Singh
        </p>
        <p className="lead" style={{ marginTop: '1.25rem' }}>{SITE.promise}</p>
        <div className="footer-cols">
          <div>
            <h2>Read</h2>
            <ul>
              <li><Link href="/start-here">Start here</Link></li>
              <li><Link href="/writing">Writing</Link></li>
              <li><Link href="/playbooks">Free playbooks</Link></li>
              <li><Link href="/newsletter">The Close</Link></li>
              <li><Link href="/writing/feed.xml">RSS</Link></li>
            </ul>
          </div>
          <div>
            <h2>Topics</h2>
            <ul>
              {PILLARS.map((p) => (
                <li key={p.slug}><Link href={`/topics/${p.slug}`}>{p.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Work with Avian</h2>
            <ul>
              <li><Link href="/work-with-avian">All paths</Link></li>
              <li><Link href="/speaking">Speaking and media</Link></li>
              <li><Link href="/coaching">Coaching: Alpha Training</Link></li>
              <li><a href={westridgeUrl(WESTRIDGE.contactPath, 'footer')}>Deals: Westridge</a></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h2>About</h2>
            <ul>
              <li><Link href="/about">About Avian</Link></li>
              <li><Link href="/track-record">Track record</Link></li>
              <li><Link href="/now">Now</Link></li>
              <li><Link href="/media">Media</Link></li>
              <li><Link href="/life">Life</Link></li>
              <li><a href={SITE.linkedin} rel="me noopener">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <p>
            © 2026 Avian Singh · {addressLines().join(', ')} · Toronto, Canada
          </p>
          <p>
            <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> · <Link href="/accessibility">Accessibility</Link>
          </p>
        </div>
        <p className="fn">
          Westridge Holdings Inc. is the firm Avian founded; deal, advisory and investment enquiries are handled by Westridge, not this site. Nothing here is an offer of securities or individual
          financial, legal, tax or medical advice.
        </p>
      </div>
    </footer>
  );
}
