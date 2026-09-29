import { STORE_CONFIG } from '../config/store';

/**
 * Format single product order message and generate WhatsApp click URL
 */
export const generateSingleProductWhatsAppUrl = (product, selectedColor = null) => {
  const number = STORE_CONFIG.whatsappNumber || "917639293554";
  const colorText = selectedColor ? `\n• *Color Selected*: ${selectedColor}` : '';
  const message = `Hello ${STORE_CONFIG.brandName},

I am interested in ordering:

• *Product*: ${product.name}
• *Price*: ${STORE_CONFIG.currencySymbol}${product.price.toLocaleString('en-IN')}${product.originalPrice ? ` (MRP: ${STORE_CONFIG.currencySymbol}${product.originalPrice.toLocaleString('en-IN')})` : ''}
• *Product ID*: ${product.id}
• *Category*: ${product.category}${colorText}

Please share current availability, custom proof preview, and payment details. Thank you!`;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};

/**
 * Format multi-item cart order message and generate WhatsApp click URL
 */
export const generateCartWhatsAppUrl = (cartItems, totalPrice) => {
  const number = STORE_CONFIG.whatsappNumber || "917639293554";
  if (!cartItems || cartItems.length === 0) {
    return `https://wa.me/${number}`;
  }

  let itemsList = cartItems.map((item, index) => {
    let customDetails = '';
    if (item.customName) customDetails += ` | Text: "${item.customName}"`;
    if (item.selectedColor) customDetails += ` | Finish: ${item.selectedColor}`;
    return `${index + 1}. *${item.name}* (ID: ${item.id})\n   Qty: ${item.quantity} | Price: ${STORE_CONFIG.currencySymbol}${(item.price * item.quantity).toLocaleString('en-IN')}${customDetails}`;
  }).join('\n\n');

  const message = `Hello ${STORE_CONFIG.brandName},

I would like to place an order for the following custom items:

${itemsList}

---------------------------------
*TOTAL ORDER VALUE*: ${STORE_CONFIG.currencySymbol}${totalPrice.toLocaleString('en-IN')}

Please confirm product availability, shipping timeframe, and payment details. Thank you!`;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};

/**
 * Format general concierge inquiry WhatsApp URL
 */
export const generateGeneralInquiryWhatsAppUrl = (customText = "") => {
  const number = STORE_CONFIG.whatsappNumber || "917639293554";
  const defaultText = `Hello ${STORE_CONFIG.brandName}, I would like to inquire about your custom handmade gifts, resin art, and personalized accessories.`;
  const message = customText || defaultText;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};
