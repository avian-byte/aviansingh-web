/** Client IP from the proxy headers (Vercel sets x-forwarded-for and x-real-ip). Only ever hashed, never stored. */
export function clientIp(h: Headers): string | null {
  return h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || null;
}
