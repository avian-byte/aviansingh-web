import Link from 'next/link';
import { FLAGS } from '@/lib/flags';
import { LETTER, cardNav, fullNav } from '@/lib/site';
import { NavLinks } from './NavLinks';

export function Wordmark() {
  return (
    <Link href="/" className="wordmark">
      <span className="mono" aria-hidden="true">
        A<b>/</b>S
      </span>
      <span>AVIAN SINGH</span>
    </Link>
  );
}

export function Header() {
  const nav = FLAGS.fullSite ? fullNav : cardNav;
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Wordmark />
        <NavLinks items={nav} />
        <div className="header-cta">
          {FLAGS.fullSite ? (
            <>
              <a href={LETTER.url('header')} className="btn btn-ghost" rel="noopener">The Letter</a>
              <Link href="/work-with-avian" className="btn">Work with Avian</Link>
            </>
          ) : (
            <Link href="/#contact" className="btn">Contact</Link>
          )}
        </div>
        <details className="menu">
          <summary aria-label="Open the menu">Menu</summary>
          <div className="menu-panel">
            <nav aria-label="Mobile">
              {nav.map((n) => (
                <Link key={n.href} href={n.href}>{n.label}</Link>
              ))}
              {FLAGS.fullSite ? (
                <>
                  <Link href="/reading">Reading</Link>
                  <Link href="/start-here">Start here</Link>
                  <Link href="/work-with-avian" className="btn">Work with Avian</Link>
                </>
              ) : (
                <Link href="/#contact" className="btn">Contact</Link>
              )}
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
