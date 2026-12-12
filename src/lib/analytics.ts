import { track } from '@vercel/analytics';

/**
 * Custom events for Vercel Web Analytics (cookieless). Only these names and only non-personal properties: which form
 * or call to action, and on which page. Never a name, email address or free text.
 */
export type AnalyticsEvent = 'form_submit' | 'cta_click' | 'share_click' | 'newsletter_submit' | 'playbook_download';

const SAFE = /^[a-z0-9\-/_.&]{1,100}$/i;

/** Keep only short identifier-like values, so personal data cannot slip into an event by mistake. */
export function safeProps(props: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(props)) if (SAFE.test(k) && SAFE.test(v) && !v.includes('@')) out[k] = v;
  return out;
}

export function trackEvent(name: AnalyticsEvent, props: Record<string, string>) {
  try {
    track(name, safeProps(props));
  } catch {
    /* analytics must never break the page */
  }
}

/** The current path, for event properties (no query string: it may carry UTM or other values). */
export const currentPath = () => (typeof location === 'undefined' ? '' : location.pathname);
