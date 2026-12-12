import { emailFooter } from '@/lib/adapters/email/footer';
import { NEWSLETTER_NAME } from '@/lib/consent';
import { SITE } from '@/lib/site';

/**
 * Emails for The Close. Table-based HTML with inline styles and a plain-text twin. Brand: paper and ink, a signal
 * rule, Archivo with Arial fallback (email clients rarely load web fonts), Source Serif for the body where supported.
 */
export const C = { ink: '#111110', paper: '#F6F1E7', line: '#DED6C6', stone: '#5A554C', signal: '#C9A35C', ember: '#7A5A24' } as const;
const SANS = 'Archivo,Arial,Helvetica,sans-serif';
const SERIF = "'Source Serif 4',Georgia,'Times New Roman',serif";

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

export interface Block { html: string; text: string }
const row = (inner: string, pad = 'padding-top:16px') => `<tr><td class="px" style="padding:0 40px;${pad}">${inner}</td></tr>`;

export const block = {
  label: (s: string): Block => ({ html: row(`<p style="margin:0;font-family:${SANS};font-size:12px;line-height:16px;letter-spacing:0.16em;text-transform:uppercase;font-weight:700;color:${C.ember}">${esc(s)}</p>`, 'padding-top:36px'), text: s.toUpperCase() }),
  h1: (s: string): Block => ({ html: row(`<h1 style="margin:0;font-family:${SANS};font-size:32px;line-height:36px;font-weight:800;letter-spacing:-0.02em;color:${C.ink}">${esc(s)}</h1>`, 'padding-top:12px'), text: s }),
  p: (s: string, muted = false): Block => ({ html: row(`<p style="margin:0;font-family:${SERIF};font-size:17px;line-height:27px;color:${muted ? C.stone : C.ink}">${esc(s)}</p>`), text: s }),
  button: (href: string, label: string): Block => ({
    html: row(`<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${C.signal}" style="background:${C.signal}"><a href="${esc(href)}" style="display:inline-block;padding:15px 26px;font-family:${SANS};font-size:15px;line-height:18px;font-weight:800;color:${C.ink};text-decoration:none">${esc(label)}</a></td></tr></table>`, 'padding-top:24px'),
    text: `${label}: ${href}`,
  }),
  link: (href: string, label: string, dek?: string): Block => ({
    html: row(`<p style="margin:0;font-family:${SANS};font-size:17px;line-height:23px;font-weight:700"><a href="${esc(href)}" style="color:${C.ink};text-decoration:none">${esc(label)}</a></p>${dek ? `<p style="margin:4px 0 0;font-family:${SERIF};font-size:15px;line-height:22px;color:${C.stone}">${esc(dek)}</p>` : ''}`, 'padding-top:20px'),
    text: `${label}${dek ? `\n${dek}` : ''}\n${href}`,
  }),
  quote: (s: string): Block => ({ html: row(`<p style="margin:0;font-family:${SERIF};font-size:15px;line-height:22px;color:${C.ink};border-left:3px solid ${C.signal};padding-left:14px">${esc(s)}</p>`), text: `"${s}"` }),
};

export function renderEmail(o: { subject: string; preheader: string; blocks: Block[]; reason: string; unsubscribeUrl?: string }) {
  const footer = emailFooter({ unsubscribeUrl: o.unsubscribeUrl, reason: o.reason });
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(o.subject)}</title>
<style>@media (max-width:620px){.container{width:100%!important}.px{padding-left:22px!important;padding-right:22px!important}}</style></head>
<body style="margin:0;padding:0;background:#EFECE6">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(o.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#EFECE6"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:${C.paper};border-collapse:collapse">
<tr><td style="height:6px;background:${C.signal};font-size:0;line-height:0">&nbsp;</td></tr>
<tr><td class="px" style="padding:24px 40px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="font-family:${SANS};font-size:18px;font-weight:900;letter-spacing:0.02em;color:${C.ink}"><a href="${esc(SITE.url)}" style="color:${C.ink};text-decoration:none">AVIAN SINGH</a></td>
<td align="right" style="font-family:${SANS};font-size:12px;letter-spacing:0.16em;text-transform:uppercase;font-weight:700;color:${C.stone}">${esc(NEWSLETTER_NAME)}</td></tr></table></td></tr>
${o.blocks.map((b) => b.html).join('\n')}
<tr><td class="px" style="padding:40px 40px 36px">${footer.html}</td></tr>
</table></td></tr></table></body></html>
`;
  const text = [...o.blocks.map((b) => b.text), footer.text].join('\n\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  return { subject: o.subject, html, text };
}

const host = () => SITE.url.replace(/^https?:\/\//, '');

export function confirmSubscriptionEmail(o: { email: string; confirmUrl: string; unsubscribeUrl: string; consentText: string; formUrl?: string }) {
  return renderEmail({
    subject: `Confirm your subscription to ${NEWSLETTER_NAME}`,
    preheader: 'One click to confirm. Nothing is sent until you do.',
    blocks: [
      block.label('Confirm your subscription'),
      block.h1('One click and you are in.'),
      block.p(`Someone, hopefully you, asked to receive ${NEWSLETTER_NAME} at ${o.email}. I only add an address after its owner confirms.`),
      block.button(o.confirmUrl, 'Confirm my subscription'),
      block.p('The link expires in 72 hours. If you did not ask for this, ignore this email and you will not hear from me again.', true),
      block.label('What you agreed to'),
      block.quote(o.consentText),
    ],
    reason: `You are receiving this one email because ${o.email} was entered in the sign-up form at ${o.formUrl ? o.formUrl.replace(/^https?:\/\//, '') : host()}. Nothing more will be sent unless you confirm.`,
    unsubscribeUrl: o.unsubscribeUrl,
  });
}

export interface LinkItem { title: string; url: string; dek?: string }

export function welcomeEmail(o: { email: string; unsubscribeUrl: string; start: LinkItem[] }) {
  return renderEmail({
    subject: `Welcome to ${NEWSLETTER_NAME}`,
    preheader: 'What to expect, and three pieces to start with.',
    blocks: [
      block.label('You are in'),
      block.h1(`Welcome to ${NEWSLETTER_NAME}.`),
      block.p('Every other Sunday I send one lesson from the work: closing deals, building teams, building a firm, and training to carry all of it. One framework you can use that week. No fluff, nothing invented.'),
      block.p('Reply to any issue. I read every reply.'),
      block.label('Start here'),
      ...o.start.slice(0, 3).map((i) => block.link(i.url, i.title, i.dek)),
    ],
    reason: `You are receiving this because ${o.email} subscribed to ${NEWSLETTER_NAME} at ${host()} and confirmed the subscription.`,
    unsubscribeUrl: o.unsubscribeUrl,
  });
}

export function playbookEmail(o: { email: string; name: string; title: string; pdfUrl: string; pageUrl: string; unsubscribeUrl: string; closeRequested: boolean }) {
  const first = o.name.trim().split(/\s+/)[0] ?? '';
  return renderEmail({
    subject: `Your copy: ${o.title}`,
    preheader: 'The playbook you asked for, as a PDF you can keep.',
    blocks: [
      block.label('Your playbook'),
      block.h1(o.title),
      block.p(`${first ? `${first}, here` : 'Here'} is the playbook you asked for.`),
      block.button(o.pdfUrl, 'Download the PDF'),
      block.link(o.pageUrl, 'Read it online'),
      ...(o.closeRequested ? [block.p(`You also asked for ${NEWSLETTER_NAME}. A separate email asks you to confirm; nothing is sent until you click it.`, true)] : []),
    ],
    reason: `You are receiving this one email because ${o.email} requested this playbook at ${host()}. You have not been added to any mailing list.`,
    unsubscribeUrl: o.unsubscribeUrl,
  });
}
