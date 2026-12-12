'use client';
import { useState } from 'react';
import { CONSENT_MARKETING } from '@/lib/consent';
import { PILLARS } from '@/lib/pillars';
import { currentPath, trackEvent } from '@/lib/analytics';

/**
 * The Close sign-up. Works without JavaScript (posts to /api/newsletter and redirects to /thanks); with JavaScript it
 * submits in place. Optional pillar segments let readers choose what they get more of.
 */
export function NewsletterForm({ id = 'close', placement, compact = false, segments = true, dark = false }: { id?: string; placement: string; compact?: boolean; segments?: boolean; dark?: boolean }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [msg, setMsg] = useState('');
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set('formPath', currentPath());
    setState('sending');
    try {
      const res = await fetch('/api/newsletter', { method: 'POST', body: fd, headers: { accept: 'application/json' } });
      const j = (await res.json()) as { ok: boolean; error?: string };
      if (j.ok) {
        setState('done');
        setMsg('Check your inbox: one email asks you to confirm. Nothing is sent until you click it.');
        trackEvent('newsletter_submit', { placement, page: currentPath() });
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
      <p className="form-status" role="status" data-testid={`${id}-done`}>
        {msg}
      </p>
    );
  return (
    <form action="/api/newsletter" method="post" onSubmit={onSubmit} className="form" data-testid={`${id}-form`} aria-label="Subscribe to The Close">
      <input type="hidden" name="formPath" value="" />
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Leave this empty</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="inline-form">
        <label htmlFor={`${id}-email`} className="sr-only">Email address</label>
        <input id={`${id}-email`} className="input" type="email" name="email" required autoComplete="email" placeholder="you@company.com" />
        <button className="btn" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Get The Close'}
        </button>
      </div>
      {segments && !compact ? (
        <fieldset>
          <legend className="small" style={{ fontWeight: 700 }}>More of (optional):</legend>
          <div className="seg">
            {PILLARS.filter((p) => p.slug !== 'life').map((p) => (
              <label key={p.slug}>
                <input type="checkbox" name="segment" value={p.slug} /> {p.short}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
      <label className="check">
        <input type="checkbox" name="consent" value="yes" required />
        <span className={dark ? '' : 'muted'}>{CONSENT_MARKETING}</span>
      </label>
      {state === 'error' ? (
        <p className="form-status" role="alert" data-state="error">
          {msg}
        </p>
      ) : null}
    </form>
  );
}
