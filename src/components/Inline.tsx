import Link from 'next/link';
import type { ReactNode } from 'react';

/**
 * Minimal inline markup for content strings: [text](href) links and **bold**. Internal links use next/link; external
 * links open in the same tab (no target=_blank) with rel="noopener".
 */
export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] && m[2]) {
      const href = m[2];
      out.push(href.startsWith('/') ? <Link key={k++} href={href}>{m[1]}</Link> : <a key={k++} href={href} rel="noopener">{m[1]}</a>);
    } else if (m[3]) out.push(<strong key={k++}>{m[3]}</strong>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** Plain text of a content string (links reduced to their text), for meta descriptions and feeds. */
export const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1');
