import { CONTACT } from '../data/landingContent';
import { getSafeExternalHref } from '@/utils/security';

export function openWhatsAppBooking(): void {
  const href = getSafeExternalHref(CONTACT.whatsappUrl);
  if (!href) return;
  window.open(href, '_blank', 'noopener,noreferrer');
}
