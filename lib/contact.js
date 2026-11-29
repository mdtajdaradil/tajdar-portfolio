import { SITE } from '@/lib/data';

// Opens Gmail compose in the browser, so it works even when the visitor
// has no default mail app set (which is why plain mailto: did nothing).
export function gmailLink(subject = '', body = '') {
  const p = new URLSearchParams({ view: 'cm', fs: '1', to: SITE.email, su: subject, body });
  return 'https://mail.google.com/mail/?' + p.toString();
}
