import Link from 'next/link';
import { nav } from '@/lib/site';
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
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Wordmark />
        <NavLinks items={nav} />
        <div className="header-cta">
          <Link href="/newsletter" className="btn btn-ghost">The Close</Link>
          <Link href="/work-with-avian" className="btn">Work with Avian</Link>
        </div>
        <details className="menu">
          <summary aria-label="Open the menu">Menu</summary>
          <div className="menu-panel">
            <nav aria-label="Mobile">
              {nav.map((n) => (
                <Link key={n.href} href={n.href}>{n.label}</Link>
              ))}
              <Link href="/newsletter">The Close (newsletter)</Link>
              <Link href="/start-here">Start here</Link>
              <Link href="/work-with-avian" className="btn">Work with Avian</Link>
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
