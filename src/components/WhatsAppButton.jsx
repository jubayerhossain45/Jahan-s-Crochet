import { MessageCircle } from "lucide-react";
import { formatPrice, storeConfig } from "../config/store";

/**
 * Generates a formatted, URL-encoded WhatsApp order URL using official wa.me format.
 */
export function buildWhatsAppOrderMessage({
  customerName,
  phone,
  address,
  orderNote,
  paymentMethod,
  items,
  subtotal,
  deliveryLabel,
  deliveryAmount,
  totalAmount,
}) {
  const lines = [
    `*New Order — ${storeConfig.brandName}*`,
    "",
    `*Customer Details*`,
    `Name: ${customerName}`,
    `Phone: ${phone}`,
    `Address: ${address}`,
    "",
    `*Ordered Items*`,
  ];

  items.forEach((item, index) => {
    const colorText =
      item.selectedColor && item.selectedColor !== "Standard"
        ? ` (${item.selectedColor})`
        : "";
    const lineTotal = item.product.price * item.quantity;
    lines.push(
      `${index + 1}. ${item.product.name}${colorText} — Qty: ${item.quantity} × ${formatPrice(
        item.product.price
      )} = ${formatPrice(lineTotal)}`
    );
  });

  lines.push("");
  lines.push(`*Order Summary*`);
  lines.push(`Subtotal: ${formatPrice(subtotal)}`);

  if (storeConfig.deliveryCharges.enabled && deliveryAmount > 0) {
    lines.push(
      `Delivery Charge (${deliveryLabel}): ${formatPrice(deliveryAmount)}`
    );
    lines.push(`Total Amount: ${formatPrice(totalAmount)}`);
  } else {
    lines.push(
      `Delivery Charge: ${storeConfig.deliveryCharges.unconfiguredNote}`
    );
    lines.push(`Total (before delivery): ${formatPrice(subtotal)}`);
  }

  lines.push(`Preferred Payment Method: ${paymentMethod}`);

  if (orderNote && orderNote.trim()) {
    lines.push("");
    lines.push(`*Order Note*`);
    lines.push(orderNote.trim());
  }

  lines.push("");
  lines.push("Please confirm item availability, delivery details, and payment.");

  return lines.join("\n");
}

export function buildWhatsAppOrderUrl(orderPayload) {
  const message = buildWhatsAppOrderMessage(orderPayload);
  const cleanNumber = String(storeConfig.whatsappNumber || "").replace(/[^\d]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppChatUrl(customText = "") {
  const cleanNumber = String(storeConfig.whatsappNumber || "").replace(/[^\d]/g, "");
  const defaultMsg = `Hello ${storeConfig.brandName}, I would like to inquire about your handmade crochet pieces.`;
  const text = customText || defaultMsg;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

export default function WhatsAppButton({
  href,
  label = "Chat on WhatsApp",
  className = "",
  variant = "primary",
}) {
  const baseStyles =
    variant === "primary"
      ? "bg-[#55443A] text-white hover:bg-[#43352D]"
      : "bg-[#F0EAE0] text-[#352D28] border border-[#352D28]/15 hover:bg-[#D9B8AE]/35";

  return (
    <a
      href={href || buildWhatsAppChatUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#55443A] ${baseStyles} ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
