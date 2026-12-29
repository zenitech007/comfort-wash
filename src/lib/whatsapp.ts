export const CONTACT_INFO = {
  brandName: "COMFORT WASH",
  slogan: "Clean Home. Healthy Family. Happier You.",
  campaignMessage: "Order Today. Live Better!",
  whatsappDisplay: "07082064124",
  whatsappInternational: "+2347082064124",
  whatsappBaseUrl: "https://wa.me/2347082064124",
  phoneDisplay: "09152610213",
  phoneInternational: "+2349152610213",
  phoneHref: "tel:+2349152610213",
} as const;

export function getWhatsAppUrl(message?: string): string {
  const defaultMessage =
    "Hello Comfort Wash, I would like to make an enquiry about your products, prices, and delivery options.";
  const text = encodeURIComponent(message || defaultMessage);
  return `${CONTACT_INFO.whatsappBaseUrl}?text=${text}`;
}

export function getProductWhatsAppUrl(
  productName: string,
  sizeNote?: string
): string {
  const sizePart = sizeNote ? ` (${sizeNote})` : "";
  const message = `Hello Comfort Wash, I am interested in your ${productName}${sizePart}. Please send me the available sizes, prices and delivery information.`;
  return getWhatsAppUrl(message);
}

export function getBulkOrderWhatsAppUrl(): string {
  return getWhatsAppUrl(
    "Hello Comfort Wash, I would like to enquire about bulk / wholesale pricing and delivery for my business or institution."
  );
}

export function getDeliveryWhatsAppUrl(): string {
  return getWhatsAppUrl(
    "Hello Comfort Wash, I would like to place an order and confirm delivery availability for my location."
  );
}
