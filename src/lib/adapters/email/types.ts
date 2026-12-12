/** Email provider adapter: transactional messages, the newsletter audience and broadcasts. */
export interface OutgoingEmail {
  to: string;
  subject: string;
  html: string;
  text: string;
  /** Extra headers, for example List-Unsubscribe and List-Unsubscribe-Post. */
  headers?: Record<string, string>;
  /** Provider tags (ASCII letters, digits, underscores and dashes only). */
  tags?: { name: string; value: string }[];
  /** Makes a retried request safe (Resend keeps keys for 24 hours). */
  idempotencyKey?: string;
  /** Overrides the adapter's sender (must be on the verified domain). */
  from?: string;
  /** Overrides the adapter's reply-to address (for example the lead's own address on internal notifications). */
  replyTo?: string;
}

/** CASL record of express consent, stored on the contact when the subscriber confirms. */
export interface ConsentRecord {
  email: string;
  /** When the confirmation link was clicked (ISO). */
  confirmedAt: string;
  /** When the form was submitted (ISO). */
  requestedAt: string;
  /** Salted hash of the IP that clicked the confirmation link. */
  ipHash?: string;
  /** Salted hash of the IP that submitted the form. */
  requestIpHash?: string;
  /** Page the signup form was on. */
  formUrl: string;
  /** The consent text that was shown next to the checkbox, verbatim. */
  consentText: string;
  method: 'double opt-in';
  /** Pillars the subscriber chose (comma-separated slugs), for segmented sends. */
  segments?: string;
}

export interface ContactState {
  email: string;
  unsubscribed: boolean;
  /** Set once the contact has confirmed through double opt-in. */
  confirmedAt: string | null;
}

export interface BroadcastInput {
  /** Internal name shown in the provider's dashboard. */
  name: string;
  subject: string;
  html: string;
  text: string;
}

export type EmailMode = 'live' | 'stub';

export interface EmailAdapter {
  readonly provider: 'resend' | 'stub';
  readonly mode: EmailMode;
  send(msg: OutgoingEmail): Promise<{ id: string }>;
  getContact(email: string): Promise<ContactState | null>;
  /** Add (or re-subscribe) a confirmed contact to the newsletter audience, with the consent record. */
  addSubscriber(record: ConsentRecord): Promise<{ status: 'added' | 'already-confirmed'; id: string }>;
  /** Mark the address unsubscribed from every broadcast. Succeeds for an address the provider has never seen. */
  unsubscribe(email: string): Promise<void>;
  /** Create a broadcast to the newsletter audience. Draft only: nothing is sent. */
  createBroadcast(input: BroadcastInput): Promise<{ id: string }>;
  sendBroadcast(id: string): Promise<{ id: string }>;
  /** Fire a named event for a contact, to start a provider automation (Resend automations). Nothing is sent by the site itself. */
  sendEvent(input: { event: string; email: string; payload?: Record<string, string | number | boolean>; idempotencyKey?: string }): Promise<void>;
}

export class EmailProviderError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string,
  ) {
    super(message);
    this.name = 'EmailProviderError';
  }
}
