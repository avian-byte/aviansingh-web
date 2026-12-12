import { SITE, addressLines } from '@/lib/site';

/**
 * CASL footer for every email this site sends (confirmation, welcome, playbook delivery, The Close): sender
 * identification (name, mailing address, a contact method; a web address is allowed), why the recipient is getting
 * it, and in commercial messages a working unsubscribe link (docs/COMPLIANCE.md P-1).
 */
export type FooterSite = Pick<typeof SITE, 'legalName' | 'building' | 'streetAddress' | 'addressSuite' | 'locality' | 'region' | 'postalCode' | 'countryName' | 'url' | 'contactPath'>;

export interface EmailFooterOptions {
  unsubscribeUrl?: string;
  reason?: string;
  site?: FooterSite;
}

export function caslAddressMissing(site: FooterSite = SITE): boolean {
  return !site.legalName.trim() || !site.streetAddress.trim() || !site.locality.trim() || !site.region.trim() || !site.url.trim();
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const host = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
const FONT = 'Archivo,Arial,Helvetica,sans-serif';
const MUTED = '#5F5B54';

export function emailFooter({ unsubscribeUrl, reason, site = SITE }: EmailFooterOptions = {}): { text: string; html: string } {
  const lines = [site.legalName, ...addressLines(site).filter(Boolean), site.countryName];
  const contact = `${site.url}${site.contactPath}`;
  const text = [
    '--',
    ...(reason ? [reason, ''] : []),
    'Sent by',
    ...lines,
    `Contact: ${contact}`,
    ...(unsubscribeUrl ? ['', `Unsubscribe: ${unsubscribeUrl}`, 'One click, no login. Unsubscribing takes effect immediately.'] : []),
  ].join('\n');
  const a = (href: string, label: string) => `<a href="${esc(href)}" style="color:${MUTED};text-decoration:underline">${esc(label)}</a>`;
  const html = [
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse">',
    `<tr><td style="border-top:1px solid #E6E1D8;padding:24px 0 0 0;font-family:${FONT};font-size:12px;line-height:18px;color:${MUTED}">`,
    reason ? `<p style="margin:0 0 12px 0">${esc(reason)}</p>` : '',
    `<p style="margin:0 0 12px 0">Sent by ${lines.map(esc).join('<br>')}<br>${a(contact, `${host(site.url)}${site.contactPath}`)}</p>`,
    unsubscribeUrl ? `<p style="margin:0">${a(unsubscribeUrl, 'Unsubscribe')} at any time. One click, no login. Unsubscribing takes effect immediately.</p>` : '',
    '</td></tr></table>',
  ].join('');
  return { text, html };
}
