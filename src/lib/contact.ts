import { track as vercelTrack } from '@vercel/analytics';

export const PHONE = '542302615587';
export const PHONE_DISPLAY = '+54 2302 61-5587';
export const CAL_URL = 'https://devcal.datitatech.com/maxichamas/30min';
export const WEB_URL = 'https://datitatech.com';
export const VCARD_URL = '/maxi-datita.vcf';

const WA_TEXT =
  'Hola Maxi, te escribo por tu tarjeta. Me interesa ver cómo la IA puede ayudar a mi negocio.';

export const whatsappUrl = (text: string = WA_TEXT) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

export type ContactEvent = 'click_whatsapp' | 'click_cal' | 'save_contact' | 'call';

/** Origen de la visita: ?src=tarjeta-v2 permite comparar tandas de tarjetas. */
const getSource = () => {
  if (typeof window === 'undefined') return 'direct';
  return new URLSearchParams(window.location.search).get('src') ?? 'qr';
};

export const track = (event: ContactEvent, extra: Record<string, string> = {}) => {
  vercelTrack(event, { src: getSource(), ...extra });
};
