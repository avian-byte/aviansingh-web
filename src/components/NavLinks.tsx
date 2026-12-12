'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function NavLinks({ items }: { items: readonly { href: string; label: string }[] }) {
  const path = usePathname() ?? '/';
  return (
    <nav className="nav" aria-label="Main">
      {items.map((n) => (
        <Link key={n.href} href={n.href} aria-current={path === n.href || path.startsWith(`${n.href}/`) ? 'page' : undefined}>
          {n.label}
        </Link>
      ))}
    </nav>
  );
}
