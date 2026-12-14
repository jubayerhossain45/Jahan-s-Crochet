import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatPrice, storeConfig } from "../config/store";
import { useCart } from "../context/CartContext";
import ProductImage from "../components/ProductImage";

export default function Cart() {
  const {
    items,
    totalItems,
    subtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
    notice,
    getQuantityInCartForProduct,
  } = useCart();

  useEffect(() => {
    document.title = `Shopping Bag — ${storeConfig.brandName}`;
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="pb-6 border-b border-[#352D28]/10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
            Review Your Selection
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#352D28] mt-1">
            Shopping Bag
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-medium text-[#81766C] hover:text-[#352D28] underline underline-offset-4 self-start sm:self-auto"
          >
            Clear bag
          </button>
        )}
      </div>

      {notice && (
        <div className="mt-5 px-4 py-3 rounded-lg bg-[#F0EAE0] border border-[#352D28]/10 text-sm text-[#352D28]">
          {notice}
        </div>
      )}

      {items.length === 0 ? (
        <div className="py-16 px-4 text-center rounded-2xl bg-[#F0EAE0]/50 border border-[#352D28]/10 mt-8">
          <div className="w-14 h-14 rounded-full bg-[#FAF8F4] border border-[#352D28]/10 flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-6 h-6 text-[#81766C]" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-2xl text-[#352D28]">
            Your shopping bag is currently empty
          </h2>
          <p className="text-sm text-[#81766C] mt-2 max-w-md mx-auto">
            Browse our handmade crochet bags, scarves, girls&apos; accessories, and winter mufflers to add pieces to your bag.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#55443A] text-white text-sm font-medium hover:bg-[#43352D] transition-colors"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-8 items-start">
          {/* Bag Items */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => {
              const totalForProduct = getQuantityInCartForProduct(item.productId);
              const canIncrease = totalForProduct < item.product.stock;

              return (
                <div
                  key={item.key}
                  className="p-4 sm:p-5 rounded-xl bg-[#FAF8F4] border border-[#352D28]/10 flex gap-4 sm:gap-5"
                >
                  <Link
                    to={`/product/${item.product.id}`}
                    className="w-24 h-28 sm:w-28 sm:h-32 rounded-lg overflow-hidden bg-[#F0EAE0] shrink-0"
                  >
                    <ProductImage
                      src={item.product.images?.[0]}
                      alt={item.product.name}
                      title={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase tracking-[0.12em] text-[#81766C]">
                          {item.product.category}
                        </p>
                        <Link
                          to={`/product/${item.product.id}`}
                          className="font-serif text-base sm:text-lg text-[#352D28] hover:underline mt-0.5 block truncate"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-xs sm:text-sm text-[#81766C] mt-1">
                          Color: {item.selectedColor} · Unit price:{" "}
                          <span className="tabular-nums text-[#352D28]">
                            {formatPrice(item.product.price)}
                          </span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.product.name}`}
                        className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-lg text-[#81766C] hover:text-[#352D28] hover:bg-[#F0EAE0] transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3 mt-4 pt-3 border-t border-[#352D28]/8">
                      <div className="flex items-center gap-3">
                        <div className="inline-flex items-center border border-[#352D28]/15 rounded-lg bg-[#FAF8F4]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center text-[#352D28] hover:bg-[#F0EAE0] rounded-l-lg transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-sm font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            disabled={!canIncrease}
                            onClick={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center text-[#352D28] hover:bg-[#F0EAE0] rounded-r-lg transition-colors disabled:opacity-35 disabled:cursor-not-allowed"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-xs text-[#81766C]">
                          ({item.product.stock} in stock)
                        </span>
                      </div>

                      <p className="text-base font-medium text-[#352D28] tabular-nums">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary Panel */}
          <aside className="lg:col-span-4 p-6 rounded-2xl bg-[#F0EAE0]/70 border border-[#352D28]/10 space-y-4">
            <h2 className="font-serif text-xl text-[#352D28]">
              Order Summary
            </h2>

            <div className="space-y-2.5 text-sm pt-2 border-t border-[#352D28]/10">
              <div className="flex items-center justify-between text-[#81766C]">
                <span>Items ({totalItems})</span>
                <span className="tabular-nums text-[#352D28] font-medium">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#81766C]">
                <span>Delivery Charge</span>
                <span className="text-xs text-[#352D28]">
                  {storeConfig.deliveryCharges.enabled
                    ? "Calculated at checkout"
                    : "Confirmed via WhatsApp"}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#352D28]/10 flex items-center justify-between">
              <span className="text-sm font-medium text-[#352D28]">
                Subtotal
              </span>
              <span className="text-xl font-semibold text-[#352D28] tabular-nums">
                {formatPrice(subtotal)}
              </span>
            </div>

            <Link
              to="/checkout"
              className="w-full min-h-[48px] px-6 py-3 rounded-lg bg-[#55443A] text-white text-sm font-medium hover:bg-[#43352D] transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              to="/shop"
              className="block text-center text-xs font-medium text-[#55443A] hover:underline py-1"
            >
              Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
