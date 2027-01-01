// Single place for Aruvi Organics contact details used across the site.
// Orders are taken on WhatsApp only — there is no backend.

export const SITE_URL = "https://www.aruviorganic.com";
export const WHATSAPP_NUMBER = "918220191642";
export const WHATSAPP_DISPLAY = "+91 82201 91642";
export const INSTAGRAM_URL = "https://www.instagram.com/aruviiorganic/";
export const INSTAGRAM_HANDLE = "@aruviiorganic";

export const buildWhatsAppUrl = (message: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_ENQUIRY_URL = buildWhatsAppUrl(
  "Hello Aruvi Organics, I have a question about your products."
);
