'use client';
import { currentPath, trackEvent } from '@/lib/analytics';
import { SITE } from '@/lib/site';

/** Share on LinkedIn and X with UTM tags. Plain links; no third-party scripts. */
export function ShareLinks({ path, title }: { path: string; title: string }) {
  const url = (src: string) => `${SITE.url}${path}?utm_source=${src}&utm_medium=social&utm_campaign=share`;
  const li = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url('linkedin'))}`;
  const xx = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url('x'))}&text=${encodeURIComponent(title)}`;
  const on = (n: string) => () => trackEvent('share_click', { network: n, page: currentPath() });
  return (
    <p className="small" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <span style={{ fontWeight: 700 }}>Share:</span>
      <a className="link" href={li} rel="noopener" onClick={on('linkedin')}>LinkedIn</a>
      <a className="link" href={xx} rel="noopener" onClick={on('x')}>X</a>
    </p>
  );
}
