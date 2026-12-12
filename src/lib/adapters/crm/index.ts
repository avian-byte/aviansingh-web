import 'server-only';
import { createAttioCrm, createFixtureCrm } from './attio';
import type { CrmAdapter } from './types';

/**
 * CRM selection: Attio whenever ATTIO_API_KEY is set, unless CRM_ADAPTER=fixture forces the fixture. Without a key
 * (the state at launch) every lead is written to the outbox (.data/crm-outbox.jsonl, and the server log) so nothing
 * is lost.
 */
export function crmMode(e: NodeJS.ProcessEnv = process.env): 'live' | 'fixture' {
  if (e.CRM_ADAPTER === 'fixture') return 'fixture';
  return e.ATTIO_API_KEY ? 'live' : 'fixture';
}

export function crmAdapter(e: NodeJS.ProcessEnv = process.env): CrmAdapter {
  return crmMode(e) === 'live' ? createAttioCrm(e.ATTIO_API_KEY ?? '', undefined, { taskAssignee: e.ATTIO_TASK_ASSIGNEE }) : createFixtureCrm();
}
export * from './types';
