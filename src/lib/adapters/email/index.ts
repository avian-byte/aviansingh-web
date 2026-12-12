import { createResendEmail, DEFAULT_FROM } from './resend';
import { stubEmail } from './stub';
import type { EmailAdapter, EmailMode } from './types';

/**
 * Email adapter selection, like the other adapters:
 *   EMAIL_ADAPTER=live                 Resend (fails loudly at send time if RESEND_API_KEY is missing)
 *   EMAIL_ADAPTER=stub                 stub, always
 *   EMAIL_ADAPTER empty                Resend in production (NODE_ENV=production) when RESEND_API_KEY is set; otherwise stub
 * The stub sends nothing: it logs and writes .data/email-outbox.jsonl.
 */
export function emailMode(e: NodeJS.ProcessEnv = process.env): EmailMode {
  const v = e.EMAIL_ADAPTER;
  if (v === 'live') return 'live';
  if (v === 'stub' || v === 'fixture') return 'stub';
  return e.NODE_ENV === 'production' && Boolean(e.RESEND_API_KEY) ? 'live' : 'stub';
}

export function resendConfig(e: NodeJS.ProcessEnv = process.env) {
  return {
    apiKey: e.RESEND_API_KEY ?? '',
    segmentId: e.RESEND_SEGMENT_ID || e.RESEND_AUDIENCE_ID || '',
    from: e.RESEND_FROM || DEFAULT_FROM,
    replyTo: e.RESEND_REPLY_TO || undefined,
  };
}

export function emailAdapter(e: NodeJS.ProcessEnv = process.env): EmailAdapter {
  return emailMode(e) === 'live' ? createResendEmail(resendConfig(e)) : stubEmail;
}

export { signToken, verifyToken, signUnsubscribeToken, verifyUnsubscribeToken, hashIp } from '@/lib/newsletter/token';
export { createResendEmail, DEFAULT_FROM, CONSENT_PROPERTIES } from './resend';
export { createStubEmail, stubEmail, stubOutbox, stubContacts, stubBroadcasts, stubEvents } from './stub';
export * from './types';
