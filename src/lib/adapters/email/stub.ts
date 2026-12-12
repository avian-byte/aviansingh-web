import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { BroadcastInput, ContactState, EmailAdapter, OutgoingEmail } from './types';

/**
 * Stub email adapter for development, tests and any deployment without RESEND_API_KEY. It sends nothing. Each message
 * is logged to the console and appended to .data/email-outbox.jsonl (best effort; memory only on read-only hosts), so
 * the double opt-in flow can be followed by hand or by the end-to-end test. Contacts live in memory.
 */
export interface StubMessage extends OutgoingEmail { id: string; at: string }

export const stubOutbox: StubMessage[] = [];
export const stubContacts = new Map<string, ContactState & { consent?: unknown }>();
export const stubBroadcasts: (BroadcastInput & { id: string; sent: boolean })[] = [];
export const stubEvents: { event: string; email: string; payload?: Record<string, string | number | boolean>; at: string }[] = [];

export const STUB_OUTBOX_FILE = path.join('.data', 'email-outbox.jsonl');

async function append(entry: unknown) {
  try {
    const file = path.join(process.cwd(), STUB_OUTBOX_FILE);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.appendFile(file, JSON.stringify(entry) + '\n');
  } catch {
    /* read-only file system: memory only */
  }
}

const newId = (p: string) => `stub-${p}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export function createStubEmail({ log = true }: { log?: boolean } = {}): EmailAdapter {
  return {
    provider: 'stub',
    mode: 'stub',
    async send(msg) {
      const entry: StubMessage = { ...msg, id: newId('email'), at: new Date().toISOString() };
      stubOutbox.push(entry);
      if (log) console.info(`[email:stub] not sent (no live provider): "${msg.subject}" to ${msg.to}`);
      await append({ id: entry.id, at: entry.at, to: msg.to, subject: msg.subject, headers: msg.headers ?? {}, text: msg.text });
      return { id: entry.id };
    },
    async getContact(email) {
      return stubContacts.get(email.toLowerCase()) ?? null;
    },
    async addSubscriber(record) {
      const key = record.email.toLowerCase();
      const c = stubContacts.get(key);
      if (c && !c.unsubscribed && c.confirmedAt) return { status: 'already-confirmed', id: key };
      stubContacts.set(key, { email: key, unsubscribed: false, confirmedAt: record.confirmedAt, consent: record });
      return { status: 'added', id: key };
    },
    async unsubscribe(email) {
      const key = email.toLowerCase();
      stubContacts.set(key, { ...(stubContacts.get(key) ?? { email: key, confirmedAt: null }), unsubscribed: true });
      if (log) console.info(`[email:stub] unsubscribed ${key}`);
    },
    async createBroadcast(input) {
      const id = newId('broadcast');
      stubBroadcasts.push({ ...input, id, sent: false });
      return { id };
    },
    async sendBroadcast(id) {
      const b = stubBroadcasts.find((x) => x.id === id);
      if (b) b.sent = true;
      return { id };
    },
    async sendEvent(input) {
      stubEvents.push({ event: input.event, email: input.email.toLowerCase(), payload: input.payload, at: new Date().toISOString() });
      if (log) console.info(`[email:stub] event ${input.event} not sent (no live provider)`);
    },
  };
}

export const stubEmail = createStubEmail();
