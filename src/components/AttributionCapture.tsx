'use client';
import { useEffect } from 'react';
import { ATTRIBUTION_COOKIE, attributionCookieString, nextAttribution, parseAttribution, readCookie, visitAttribution } from '@/lib/attribution';

/** Stores the first visit's UTM parameters and referrer in a first-party cookie (src/lib/attribution.ts). Renders nothing. */
export function AttributionCapture() {
  useEffect(() => {
    try {
      const existing = parseAttribution(readCookie(document.cookie, ATTRIBUTION_COOKIE));
      const visit = visitAttribution({ search: location.search, referrer: document.referrer, host: location.host, pathname: location.pathname });
      const next = nextAttribution(existing, visit);
      if (next) document.cookie = attributionCookieString(next, location.protocol === 'https:');
    } catch {
      /* cookies disabled: forms still work, without attribution */
    }
  }, []);
  return null;
}
