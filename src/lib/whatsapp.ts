// The only place the business number lives.
export const WHATSAPP_NUMBER = '593963299948';

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
