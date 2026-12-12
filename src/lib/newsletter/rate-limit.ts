/**
 * Fixed-window, in-memory rate limiter for the newsletter form. It limits one server instance: on serverless hosting
 * each instance keeps its own counts, so treat it as a brake on casual abuse and add a platform rule (for example a
 * Vercel WAF rate limit on /api/newsletter) for anything stronger (docs/PUBLISHING.md).
 */
export interface RateLimiter {
  /** Records one hit for the key. ok is false once the key has used up its limit in the current window. */
  hit(key: string): { ok: boolean; retryAfterSeconds: number };
  reset(): void;
}

export function createRateLimiter({ limit, windowMs, now = () => Date.now(), maxKeys = 10_000 }: { limit: number; windowMs: number; now?: () => number; maxKeys?: number }): RateLimiter {
  const hits = new Map<string, { start: number; count: number }>();
  return {
    hit(key) {
      const t = now();
      let w = hits.get(key);
      if (!w || t - w.start >= windowMs) {
        if (hits.size >= maxKeys) for (const [k, v] of hits) if (t - v.start >= windowMs) hits.delete(k);
        w = { start: t, count: 0 };
        hits.set(key, w);
      }
      w.count += 1;
      return w.count <= limit ? { ok: true, retryAfterSeconds: 0 } : { ok: false, retryAfterSeconds: Math.ceil((w.start + windowMs - t) / 1000) };
    },
    reset() {
      hits.clear();
    },
  };
}

/** Per client IP: 10 signups in 10 minutes. Per address: 3 confirmation emails an hour, so nobody can be flooded. */
export const signupLimiterByIp = createRateLimiter({ limit: 10, windowMs: 10 * 60_000 });
export const signupLimiterByEmail = createRateLimiter({ limit: 3, windowMs: 60 * 60_000 });
/** Lead forms (/api/forms/*): 8 submissions in 10 minutes per IP, across all form kinds. */
export const formLimiterByIp = createRateLimiter({ limit: 8, windowMs: 10 * 60_000 });
/** Unsubscribe by typed address (no token): 20 in 10 minutes per IP. */
export const unsubscribeLimiterByIp = createRateLimiter({ limit: 20, windowMs: 10 * 60_000 });
