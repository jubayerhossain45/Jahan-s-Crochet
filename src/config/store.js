/**
 * ============================================================================
 * JAHAN'S CROCHET — STORE CONFIGURATION FILE
 * ============================================================================
 *
 * Welcome! Edit this file in VS Code to update your WhatsApp order number,
 * delivery charges, social media links, and store details.
 *
 * IMPORTANT FOR WHATSAPP ORDERS:
 * - Replace `whatsappNumber` with your real WhatsApp number in international
 *   format WITHOUT the "+" sign, spaces, or dashes.
 * - Example for Bangladesh: "8801712345678"
 */

export const storeConfig = {
  brandName: "Jahan's Crochet",
  tagline: "Made with Love, Crafted by Hand.",
  announcementText: "Handcrafted with love, made just for you.",

  // Currency configuration (Bangladesh Taka)
  currencySymbol: "৳",
  currencyCode: "BDT",

  // Brand logo path (stored in /public/assets/aistudio/)
  logoPath: "/assets/aistudio/WhatsApp_Image_2026-12-13_at_2.24.02_PM_29cced56.jpeg",

  /**
   * WHATSAPP INTEGRATION
   * Replace "8801XXXXXXXXX" with your active WhatsApp business number.
   * Format: Country code + phone number without "+" (e.g., "8801700000000").
   */
  whatsappNumber: "8801612407608",

  /**
   * DELIVERY CHARGES CONFIGURATION
   * By default, `enabled` is set to `false` so no unverified charge is shown.
   * When you are ready to set fixed delivery charges:
   *   1. Change `enabled` to `true`
   *   2. Enter your exact Inside City and Outside City amounts in BDT
   *   3. Optionally set `freeDeliveryAbove` (or keep null if not offered)
   */
  deliveryCharges: {
    enabled: false,
    insideCityLabel: "Inside City",
    insideCityAmount: 100,
    outsideCityLabel: "Outside City",
    outsideCityAmount: 150,
    freeDeliveryAbove: null,
    unconfiguredNote: "Confirmed manually via WhatsApp based on your delivery area",
  },

  /**
   * PAYMENT OPTIONS (Order Preference Only)
   * Customers choose their preferred method at checkout.
   * Actual payment numbers and confirmation are shared manually via WhatsApp.
   */
  paymentMethods: [
    {
      id: "cod",
      label: "Cash on Delivery (COD)",
      description: "Pay in cash upon receiving your handmade parcel.",
    },
    {
      id: "bkash",
      label: "bKash",
      description: "Account details will be shared on WhatsApp after order review.",
    },
    {
      id: "nagad",
      label: "Nagad",
      description: "Account details will be shared on WhatsApp after order review.",
    },
    {
      id: "rocket",
      label: "Rocket",
      description: "Account details will be shared on WhatsApp after order review.",
    },
  ],

  /**
   * SOCIAL & CONTACT PLACEHOLDERS
   * Update these with your official store links and email address.
   */
  socialLinks: {
    instagram: "https://instagram.com/jahanscrochet.placeholder",
    instagramHandle: "@jahans.crochet",
    facebook: "https://facebook.com/jahanscrochet.placeholder",
    facebookHandle: "Jahan's Crochet",
    email: "isratisha1103@gmail.com",
  },

  /**
   * BUSINESS CONTACT PLACEHOLDERS
   * Update these details for your Contact page.
   */
  contactInfo: {
    location: "[Editable Placeholder: Your City / Studio Location, Bangladesh]",
    hours: "[Editable Placeholder: Saturday – Thursday, 10:00 AM – 8:00 PM]",
    responseNote: "Orders and custom color inquiries are answered manually via WhatsApp.",
  },
};

/**
 * Helper to check if the store owner has replaced the placeholder WhatsApp number.
 */
export function isWhatsAppConfigured() {
  return (
    Boolean(storeConfig.whatsappNumber) &&
    !storeConfig.whatsappNumber.includes("X") &&
    /^\d{8,15}$/.test(storeConfig.whatsappNumber)
  );
}

/**
 * Helper to format prices consistently in BDT.
 */
export function formatPrice(amount) {
  const num = Number(amount) || 0;
  return `${storeConfig.currencySymbol}${num.toLocaleString("en-BD")}`;
}
