import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";
import {
  formatPrice,
  isWhatsAppConfigured,
  storeConfig,
} from "../config/store";
import { useCart } from "../context/CartContext";
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
} from "../components/WhatsAppButton";
import ProductImage from "../components/ProductImage";

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [orderNote, setOrderNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState(
    storeConfig.paymentMethods[0]?.label || "Cash on Delivery (COD)"
  );
  const [deliveryZone, setDeliveryZone] = useState("inside");
  const [errors, setErrors] = useState({});
  const [generatedOrder, setGeneratedOrder] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = `Checkout — ${storeConfig.brandName}`;
  }, []);

  const deliveryEnabled = Boolean(storeConfig.deliveryCharges.enabled);
  const deliveryAmount = deliveryEnabled
    ? deliveryZone === "inside"
      ? Number(storeConfig.deliveryCharges.insideCityAmount) || 0
      : Number(storeConfig.deliveryCharges.outsideCityAmount) || 0
    : 0;
  const deliveryLabel =
    deliveryZone === "inside"
      ? storeConfig.deliveryCharges.insideCityLabel
      : storeConfig.deliveryCharges.outsideCityLabel;
  const totalAmount = subtotal + deliveryAmount;

  function validateForm() {
    const nextErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const cleanDigits = phone.replace(/[^\d]/g, "");
    if (!phone.trim() || cleanDigits.length < 8) {
      nextErrors.phone = "Please enter a valid contact phone number.";
    }
    if (!address.trim() || address.trim().length < 8) {
      nextErrors.address = "Please enter your complete delivery address.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handlePlaceOrderViaWhatsApp(e) {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validateForm()) return;

    const payload = {
      customerName: fullName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      orderNote: orderNote.trim(),
      paymentMethod,
      items,
      subtotal,
      deliveryLabel,
      deliveryAmount,
      totalAmount,
    };

    const url = buildWhatsAppOrderUrl(payload);
    const message = buildWhatsAppOrderMessage(payload);

    setGeneratedOrder({ url, message });
    setCopied(false);

    // Open WhatsApp via a clean anchor link click (no window.open)
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  async function handleCopyMessage() {
    if (!generatedOrder?.message) return;
    try {
      await navigator.clipboard.writeText(generatedOrder.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored gracefully
    }
  }

  if (items.length === 0 && !generatedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="w-14 h-14 rounded-full bg-[#F0EAE0] flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="w-6 h-6 text-[#81766C]" aria-hidden="true" />
        </div>
        <h1 className="font-serif text-3xl text-[#352D28]">
          Your bag is empty
        </h1>
        <p className="text-sm text-[#81766C] mt-2">
          Add at least one handmade crochet item before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#55443A] text-white text-sm font-medium hover:bg-[#43352D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return to Shop</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="pb-6 border-b border-[#352D28]/10">
        <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
          WhatsApp Order Checkout
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#352D28] mt-1">
          Complete Your Order
        </h1>
        <p className="text-sm text-[#81766C] mt-2 max-w-2xl">
          Fill in your delivery information below. Clicking &ldquo;Place Order via WhatsApp&rdquo; prepares your order message so we can manually confirm availability, delivery, and payment with you.
        </p>
      </div>

      {generatedOrder ? (
        <div className="mt-8 max-w-2xl mx-auto p-6 sm:p-8 rounded-2xl bg-[#F0EAE0]/65 border border-[#352D28]/15 space-y-5">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
              Ready to Send
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#352D28] mt-1">
              Send Your Order on WhatsApp
            </h2>
            <p className="text-sm text-[#81766C] mt-2">
              Your order is not automatically confirmed until you send the message in WhatsApp and receive confirmation from {storeConfig.brandName}.
            </p>
          </div>

          {!isWhatsAppConfigured() && (
            <div className="p-3.5 rounded-lg bg-[#FAF8F4] border border-[#D9B8AE] text-xs text-[#352D28]">
              Store owner notice: Replace the placeholder number in{" "}
              <code className="font-mono">src/config/store.js</code> (currently{" "}
              <code className="font-mono">{storeConfig.whatsappNumber}</code>) with your active WhatsApp number.
            </div>
          )}

          <div className="p-4 rounded-xl bg-[#FAF8F4] border border-[#352D28]/10">
            <p className="text-xs font-medium text-[#81766C] mb-2">
              Formatted WhatsApp Message Preview
            </p>
            <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#352D28] leading-relaxed">
              {generatedOrder.message}
            </pre>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={generatedOrder.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-h-[48px] px-6 py-3 rounded-lg bg-[#55443A] text-white text-sm font-medium hover:bg-[#43352D] transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Open WhatsApp &amp; Send Order</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyMessage}
              className="min-h-[48px] px-5 py-3 rounded-lg border border-[#352D28]/20 bg-[#FAF8F4] text-[#352D28] text-sm font-medium hover:bg-[#F0EAE0] transition-colors inline-flex items-center justify-center gap-2"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Message</span>
                </>
              )}
            </button>
          </div>

          <div className="pt-4 border-t border-[#352D28]/10 flex flex-wrap items-center justify-between gap-3 text-xs">
            <button
              type="button"
              onClick={() => setGeneratedOrder(null)}
              className="text-[#55443A] font-medium hover:underline"
            >
              Edit Order Details
            </button>
            <button
              type="button"
              onClick={() => {
                clearCart();
                setGeneratedOrder(null);
              }}
              className="text-[#81766C] hover:text-[#352D28] underline"
            >
              I&apos;ve sent my message — clear my bag
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handlePlaceOrderViaWhatsApp}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-8 items-start"
        >
          {/* Left: Customer & Payment Form */}
          <div className="lg:col-span-7 space-y-6">
            <section className="p-5 sm:p-7 rounded-2xl bg-[#FAF8F4] border border-[#352D28]/10 space-y-4">
              <h2 className="font-serif text-xl text-[#352D28]">
                Customer &amp; Delivery Details
              </h2>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-sm font-medium text-[#352D28] mb-1.5"
                >
                  Full Name <span className="text-[#55443A]">*</span>
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full min-h-[46px] px-4 rounded-lg bg-[#FAF8F4] border border-[#352D28]/20 text-sm text-[#352D28] focus:outline-2 focus:outline-[#55443A]"
                />
                {errors.fullName && (
                  <p className="text-xs text-[#8C3B32] mt-1">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-sm font-medium text-[#352D28] mb-1.5"
                >
                  Phone Number <span className="text-[#55443A]">*</span>
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 01XXXXXXXXX"
                  className="w-full min-h-[46px] px-4 rounded-lg bg-[#FAF8F4] border border-[#352D28]/20 text-sm text-[#352D28] focus:outline-2 focus:outline-[#55443A]"
                />
                {errors.phone && (
                  <p className="text-xs text-[#8C3B32] mt-1">{errors.phone}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-sm font-medium text-[#352D28] mb-1.5"
                >
                  Full Delivery Address <span className="text-[#55443A]">*</span>
                </label>
                <textarea
                  id="checkout-address"
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Flat, Road, Area, Thana, District"
                  className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#352D28]/20 text-sm text-[#352D28] focus:outline-2 focus:outline-[#55443A]"
                />
                {errors.address && (
                  <p className="text-xs text-[#8C3B32] mt-1">
                    {errors.address}
                  </p>
                )}
              </div>

              {deliveryEnabled && (
                <div>
                  <p className="block text-sm font-medium text-[#352D28] mb-2">
                    Delivery Area
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <label
                      className={`p-3.5 rounded-lg border cursor-pointer flex items-center justify-between text-sm ${
                        deliveryZone === "inside"
                          ? "border-[#55443A] bg-[#F0EAE0]/60"
                          : "border-[#352D28]/15"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="deliveryZone"
                          checked={deliveryZone === "inside"}
                          onChange={() => setDeliveryZone("inside")}
                          className="accent-[#55443A]"
                        />
                        <span>{storeConfig.deliveryCharges.insideCityLabel}</span>
                      </span>
                      <span className="tabular-nums font-medium">
                        {formatPrice(storeConfig.deliveryCharges.insideCityAmount)}
                      </span>
                    </label>
                    <label
                      className={`p-3.5 rounded-lg border cursor-pointer flex items-center justify-between text-sm ${
                        deliveryZone === "outside"
                          ? "border-[#55443A] bg-[#F0EAE0]/60"
                          : "border-[#352D28]/15"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="deliveryZone"
                          checked={deliveryZone === "outside"}
                          onChange={() => setDeliveryZone("outside")}
                          className="accent-[#55443A]"
                        />
                        <span>{storeConfig.deliveryCharges.outsideCityLabel}</span>
                      </span>
                      <span className="tabular-nums font-medium">
                        {formatPrice(storeConfig.deliveryCharges.outsideCityAmount)}
                      </span>
                    </label>
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="checkout-note"
                  className="block text-sm font-medium text-[#352D28] mb-1.5"
                >
                  Order Note <span className="text-[#81766C] font-normal">(Optional)</span>
                </label>
                <textarea
                  id="checkout-note"
                  rows={2}
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="Gift wrapping request, preferred delivery time, or color note..."
                  className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#352D28]/20 text-sm text-[#352D28] focus:outline-2 focus:outline-[#55443A]"
                />
              </div>
            </section>

            {/* Payment Preference */}
            <section className="p-5 sm:p-7 rounded-2xl bg-[#FAF8F4] border border-[#352D28]/10 space-y-4">
              <div>
                <h2 className="font-serif text-xl text-[#352D28]">
                  Preferred Payment Method
                </h2>
                <p className="text-xs text-[#81766C] mt-1">
                  Select your preferred option. No online payment is processed on this website—final payment instructions are confirmed manually on WhatsApp.
                </p>
              </div>

              <div className="space-y-2.5">
                {storeConfig.paymentMethods.map((method) => {
                  const selected = paymentMethod === method.label;
                  return (
                    <label
                      key={method.id}
                      className={`block p-4 rounded-xl border cursor-pointer transition-colors ${
                        selected
                          ? "border-[#55443A] bg-[#F0EAE0]/65"
                          : "border-[#352D28]/15 hover:bg-[#F0EAE0]/30"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.label}
                          checked={selected}
                          onChange={() => setPaymentMethod(method.label)}
                          className="mt-1 accent-[#55443A]"
                        />
                        <div>
                          <p className="text-sm font-medium text-[#352D28]">
                            {method.label}
                          </p>
                          <p className="text-xs text-[#81766C] mt-0.5">
                            {method.description}
                          </p>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5 p-6 rounded-2xl bg-[#F0EAE0]/70 border border-[#352D28]/10 space-y-5 lg:sticky lg:top-24">
            <h2 className="font-serif text-xl text-[#352D28]">
              Your Order ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>

            <ul className="space-y-3.5 max-h-80 overflow-y-auto pr-1">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex items-center gap-3 pb-3 border-b border-[#352D28]/10 last:border-b-0"
                >
                  <div className="w-14 h-16 rounded-lg overflow-hidden bg-[#FAF8F4] shrink-0">
                    <ProductImage
                      src={item.product.images?.[0]}
                      alt={item.product.name}
                      title={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#352D28] truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-[#81766C] mt-0.5">
                      {item.selectedColor} · Qty {item.quantity} ×{" "}
                      <span className="tabular-nums">
                        {formatPrice(item.product.price)}
                      </span>
                    </p>
                  </div>
                  <p className="text-sm font-medium text-[#352D28] tabular-nums shrink-0">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="space-y-2.5 pt-3 border-t border-[#352D28]/10 text-sm">
              <div className="flex items-center justify-between text-[#81766C]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#352D28] font-medium">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex items-start justify-between gap-4 text-[#81766C]">
                <span>Delivery Charge</span>
                <span className="text-right text-xs sm:text-sm text-[#352D28] tabular-nums">
                  {deliveryEnabled
                    ? formatPrice(deliveryAmount)
                    : storeConfig.deliveryCharges.unconfiguredNote}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#352D28]/10 flex items-center justify-between">
              <span className="text-sm font-medium text-[#352D28]">
                {deliveryEnabled ? "Total Amount" : "Estimated Subtotal"}
              </span>
              <span className="text-xl font-semibold text-[#352D28] tabular-nums">
                {formatPrice(totalAmount)}
              </span>
            </div>

            <button
              type="submit"
              className="w-full min-h-[50px] px-6 py-3.5 rounded-lg bg-[#55443A] text-white text-sm font-medium tracking-wide hover:bg-[#43352D] transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>PLACE ORDER VIA WHATSAPP</span>
            </button>

            <p className="text-[11px] text-[#81766C] leading-relaxed text-center">
              WhatsApp redirection prepares your order message. Orders are confirmed only after sending the message and receiving owner confirmation.
            </p>
          </aside>
        </form>
      )}
    </div>
  );
}
