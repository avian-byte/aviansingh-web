'use client';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { currentPath, trackEvent } from '@/lib/analytics';

/** A link that records a cookieless `cta_click` event (which call to action, where), with no personal data. */
export function TrackedLink({ href, cta, placement, className, children, testId, external = false }: { href: string; cta: string; placement: string; className?: string; children: ReactNode; testId?: string; external?: boolean }) {
  const onClick = () => trackEvent('cta_click', { cta, placement, page: currentPath() });
  if (external || /^https?:/.test(href))
    return (
      <a href={href} className={className} data-testid={testId} onClick={onClick} rel="noopener">
        {children}
      </a>
    );
  return (
    <Link href={href} className={className} data-testid={testId} onClick={onClick}>
      {children}
    </Link>
  );
}
