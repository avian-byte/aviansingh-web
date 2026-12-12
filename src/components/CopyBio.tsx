'use client';
import { useState } from 'react';

/** A bio in a read-only text area with a copy button (the text area stays selectable without JavaScript). */
export function CopyBio({ id, label, text }: { id: string; label: string; text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="bio-box stack">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <label htmlFor={id} style={{ fontWeight: 800 }}>
          {label} <span className="muted small">({text.split(/\s+/).length} words)</span>
        </label>
        <button
          type="button"
          className="btn btn-ghost"
          style={{ minHeight: 40, padding: '0.4rem 0.9rem', fontSize: '0.9rem' }}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            } catch {
              /* clipboard blocked: the text stays selectable */
            }
          }}
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <textarea id={id} readOnly value={text} rows={Math.min(14, Math.ceil(text.length / 80) + 1)} />
      <span className="sr-only" aria-live="polite">{copied ? `${label} copied` : ''}</span>
    </div>
  );
}
