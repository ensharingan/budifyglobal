/** Public WhatsApp contact. Change here only. Digits only, with country code, no "+". */
export const WHATSAPP_NUMBER = '27658042969';
export const WHATSAPP_DISPLAY = '+27 65 804 2969';
export const whatsappUrl = (text = 'Hi Budify, I would like to know more about your POS.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
