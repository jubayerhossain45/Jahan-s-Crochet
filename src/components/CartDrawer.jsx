import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from "lucide-react";
import { formatPrice } from "../config/store";
import { useCart } from "../context/CartContext";
import ProductImage from "./ProductImage";

export default function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    notice,
    getQuantityInCartForProduct,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    function onKeyDown(e) {
      if (e.key === "Escape") closeCart();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#352D28]/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={closeCart}
    >
      <div
        className="w-full max-w-md bg-[#FAF8F4] h-full flex flex-col shadow-2xl border-l border-[#352D28]/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#352D28]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#55443A]" aria-hidden="true" />
            <h2 className="font-serif text-lg text-[#352D28]">
              Your Bag{" "}
              <span className="text-sm font-sans text-[#81766C] tabular-nums">
                ({totalItems})
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-[#81766C] hover:text-[#352D28] hover:bg-[#F0EAE0] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Feedback Banner */}
        {notice && (
          <div className="px-5 py-2.5 bg-[#F0EAE0] text-xs text-[#352D28] border-b border-[#352D28]/10">
            {notice}
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-14 h-14 rounded-full bg-[#F0EAE0] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#81766C]" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl text-[#352D28]">
                Your bag is empty
              </h3>
              <p className="text-sm text-[#81766C] mt-2 max-w-xs">
                Discover handmade crochet bags, scarves, mufflers, and accessories crafted with care.
              </p>
              <Link
                to="/shop"
                onClick={closeCart}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#55443A] text-white text-sm font-medium hover:bg-[#43352D] transition-colors"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => {
                const totalForProduct = getQuantityInCartForProduct(item.productId);
                const canIncrease = totalForProduct < item.product.stock;

                return (
                  <li
                    key={item.key}
                    className="flex gap-3.5 pb-4 border-b border-[#352D28]/10 last:border-b-0"
                  >
                    <Link
                      to={`/product/${item.product.id}`}
                      onClick={closeCart}
                      className="w-20 h-24 rounded-lg overflow-hidden bg-[#F0EAE0] shrink-0"
                    >
                      <ProductImage
                        src={item.product.images?.[0]}
                        alt={item.product.name}
                        title={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            to={`/product/${item.product.id}`}
                            onClick={closeCart}
                            className="font-serif text-sm sm:text-[15px] text-[#352D28] hover:underline line-clamp-1"
                          >
                            {item.product.name}
                          </Link>
                          <p className="text-xs text-[#81766C] mt-0.5">
                            {item.selectedColor} · {formatPrice(item.product.price)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Remove ${item.product.name}`}
                          className="p-1.5 text-[#81766C] hover:text-[#352D28] rounded transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#352D28]/15 rounded-lg bg-[#FAF8F4]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="min-w-[34px] min-h-[34px] inline-flex items-center justify-center text-[#352D28] hover:bg-[#F0EAE0] rounded-l-lg transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            disabled={!canIncrease}
                            onClick={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="min-w-[34px] min-h-[34px] inline-flex items-center justify-center text-[#352D28] hover:bg-[#F0EAE0] rounded-r-lg transition-colors disabled:opacity-35 disabled:cursor-not-allowed"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="text-sm font-medium text-[#352D28] tabular-nums">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-5 py-5 border-t border-[#352D28]/10 bg-[#F0EAE0]/50 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#81766C]">Subtotal</span>
              <span className="text-base font-semibold text-[#352D28] tabular-nums">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="text-xs text-[#81766C]">
              Delivery details and order confirmation are finalized via WhatsApp at checkout.
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <Link
                to="/cart"
                onClick={closeCart}
                className="min-h-[44px] px-4 py-2.5 rounded-lg border border-[#352D28]/20 bg-[#FAF8F4] text-[#352D28] text-xs sm:text-sm font-medium hover:bg-[#F0EAE0] transition-colors inline-flex items-center justify-center whitespace-nowrap"
              >
                View Bag
              </Link>
              <Link
                to="/checkout"
                onClick={closeCart}
                className="min-h-[44px] px-4 py-2.5 rounded-lg bg-[#55443A] text-white text-xs sm:text-sm font-medium hover:bg-[#43352D] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <span>Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
