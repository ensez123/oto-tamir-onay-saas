/**
 * Cleans phone number to international WhatsApp format (e.g. 905321234567)
 */
export function formatWhatsAppPhone(phone: string): string {
  let cleaned = phone.replace(/\D/g, '');
  
  // If starts with 05..., replace leading 0 with 90
  if (cleaned.startsWith('05')) {
    cleaned = '90' + cleaned.substring(1);
  } else if (cleaned.length === 10 && cleaned.startsWith('5')) {
    cleaned = '90' + cleaned;
  }
  
  return cleaned;
}

/**
 * Generates wa.me deep-link with pre-filled message for vehicle inspection approval.
 */
export function generateWhatsAppLink(
  phone: string,
  plateNumber: string,
  ticketId: string,
  token: string,
  baseUrl: string = typeof window !== 'undefined' ? window.location.origin : 'https://ototamironay.com'
): string {
  const formattedPhone = formatWhatsAppPhone(phone);
  const magicUrl = `${baseUrl}/v/${ticketId}?t=${token}`;

  const message = `Sayın Müşterimiz,\n\n🚗 *${plateNumber.toUpperCase()}* plakalı aracınızın arıza tespit ve parça onay formu hazırlanmıştır.\n\nFotoğraflı ve detaylı fiyat listesini inceleyip tek tıkla onaylamak için lütfen aşağıdaki bağlantıya dokunun:\n\n👉 ${magicUrl}\n\nİyi günler dileriz.`;

  return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
}
