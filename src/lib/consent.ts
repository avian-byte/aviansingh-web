import { SITE, contactUrl, postalAddress } from './site';

export const NEWSLETTER_NAME = 'The Close';

export const CONSENT_GENERAL =
  'I agree that Avian Singh may collect and use the information in this form to respond to my request, as described in the privacy policy. My information is never sold.';
export const CONSENT_MARKETING =
  'Send me The Close, Avian Singh’s newsletter, by email every other Sunday, with occasional related updates. I can withdraw consent at any time using the unsubscribe link in every message.';
export const CONSENT_MARKETING_VERSION = 'the-close-2026-12';
export const CONSENT_VERSIONS: Record<string, string> = { [CONSENT_MARKETING_VERSION]: CONSENT_MARKETING };
/** Consent for a playbook download: one email delivering it (the page also offers it immediately). */
export const CONSENT_PLAYBOOK =
  'Email me this playbook. I agree that Avian Singh may use my name and email address to send it and to keep a record of my request, as described in the privacy policy.';
/** CASL sender identification: name, mailing address and a contact method (a web address is permitted). */
export const CASL_IDENTIFICATION = `${SITE.legalName}, ${postalAddress()}. Contact: ${contactUrl()}`;
