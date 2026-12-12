import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { Lead } from './types';

/** Local append-only outbox so a lead is never lost when the CRM is down or not configured. */
export const memoryOutbox: { id: string; lead: Lead; reason: string }[] = [];

export async function writeOutbox(lead: Lead, reason: string): Promise<string> {
  const id = `outbox-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  memoryOutbox.push({ id, lead, reason });
  // Serverless file systems do not persist: log the minimum needed to recover the lead from the platform logs.
  // Until ATTIO_API_KEY is set this log line is the record of the lead (docs/CRM.md, privacy policy: hosting logs).
  console.info(`[crm:outbox] ${JSON.stringify({ id, reason, lead })}`);
  try {
    const dir = path.join(process.cwd(), '.data');
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(path.join(dir, 'crm-outbox.jsonl'), JSON.stringify({ id, reason, at: new Date().toISOString(), lead }) + '\n');
  } catch {
    /* read-only FS: memory only; log so ops can see it */
    console.warn(`[crm] outbox write failed for ${id}`);
  }
  return id;
}
