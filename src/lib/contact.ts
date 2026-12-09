/** Public WhatsApp contact. Change here only. Digits only, with country code, no "+". */
export const WHATSAPP_NUMBER = '27614232317';
export const WHATSAPP_DISPLAY = '+27 61 423 2317';
export const whatsappUrl = (text = 'Hi Budify, I would like to know more about your POS.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
