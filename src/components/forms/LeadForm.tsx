'use client';
import { useState } from 'react';
import { CONSENT_GENERAL, CONSENT_MARKETING, CONSENT_PLAYBOOK } from '@/lib/consent';
import { currentPath, trackEvent } from '@/lib/analytics';
import { FLAGS } from '@/lib/flags';

export interface Field {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'date' | 'select' | 'textarea' | 'url';
  required?: boolean;
  options?: readonly string[];
  hint?: string;
  autoComplete?: string;
  placeholder?: string;
}

/**
 * A lead form posting to /api/forms/<kind>. Works without JavaScript (303 redirect to /thanks). Fields beyond name,
 * email, organisation, phone and message are stored as details on the CRM note. The optional The Close box starts its
 * own double opt-in.
 */
export function LeadForm({ kind, fields, submitLabel, hidden = {}, id = kind, closeBox = FLAGS.theClose, dark = false }: { kind: string; fields: Field[]; submitLabel: string; hidden?: Record<string, string>; id?: string; closeBox?: boolean; dark?: boolean }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [msg, setMsg] = useState('');
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set('page', currentPath());
    setState('sending');
    try {
      const res = await fetch(`/api/forms/${kind}`, { method: 'POST', body: fd, headers: { accept: 'application/json' } });
      const j = (await res.json()) as { ok: boolean; error?: string; redirect?: string };
      if (j.ok) {
        trackEvent(kind === 'playbook' ? 'playbook_download' : 'form_submit', { form: kind, page: currentPath(), ...(hidden.playbook ? { playbook: hidden.playbook } : {}) });
        if (j.redirect) {
          window.location.assign(j.redirect);
          return;
        }
        setState('done');
        setMsg('Thank you. Your message is in, and I reply personally, usually within two business days.');
      } else {
        setState('error');
        setMsg(j.error ?? 'Something went wrong. Please try again.');
      }
    } catch {
      setState('error');
      setMsg('Something went wrong. Please try again.');
    }
  }
  if (state === 'done')
    return (
      <p className="form-status" role="status" tabIndex={-1} data-testid={`${id}-done`}>
        {msg}
      </p>
    );
  const consent = kind === 'playbook' ? CONSENT_PLAYBOOK : CONSENT_GENERAL;
  return (
    <form action={`/api/forms/${kind}`} method="post" onSubmit={onSubmit} className="form" data-testid={`${id}-form`} noValidate={false}>
      <input type="hidden" name="page" value="" />
      {Object.entries(hidden).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Leave this empty</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {fields.map((f) => {
        const fid = `${id}-${f.name}`;
        const hintId = f.hint ? `${fid}-hint` : undefined;
        return (
          <div className="field" key={f.name}>
            <label htmlFor={fid}>
              {f.label}
              {f.required ? '' : <span className="muted" style={{ fontWeight: 400 }}> (optional)</span>}
            </label>
            {f.hint ? <span className="hint" id={hintId}>{f.hint}</span> : null}
            {f.type === 'select' ? (
              <select id={fid} name={f.name} className="select" required={f.required} aria-describedby={hintId} defaultValue="">
                <option value="" disabled>
                  Choose one
                </option>
                {f.options?.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            ) : f.type === 'textarea' ? (
              <textarea id={fid} name={f.name} className="textarea" required={f.required} aria-describedby={hintId} placeholder={f.placeholder} maxLength={4000} />
            ) : (
              <input id={fid} name={f.name} className="input" type={f.type ?? 'text'} required={f.required} autoComplete={f.autoComplete} aria-describedby={hintId} placeholder={f.placeholder} />
            )}
          </div>
        );
      })}
      <label className="check">
        <input type="checkbox" name="consent" value="yes" required />
        <span className={dark ? '' : 'muted'}>
          {consent} <a className="link" href="/privacy">Privacy policy</a>.
        </span>
      </label>
      {closeBox ? (
        <label className="check">
          <input type="checkbox" name="marketing" value="yes" />
          <span className={dark ? '' : 'muted'}>{CONSENT_MARKETING} (Optional; you will get one email to confirm.)</span>
        </label>
      ) : null}
      <div>
        <button className="btn" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : submitLabel}
        </button>
      </div>
      {state === 'error' ? (
        <p className="form-status" role="alert" data-state="error">
          {msg}
        </p>
      ) : null}
    </form>
  );
}
