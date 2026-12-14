import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Minus, Plus, ShoppingBag, X, ArrowRight } from "lucide-react";
import { formatPrice } from "../config/store";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import ProductImage from "./ProductImage";

export default function QuickViewModal({ product, onClose }) {
  const { addToCart, getQuantityInCartForProduct } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) return;
    setActiveImage(0);
    setSelectedColor(
      product.colors && product.colors.length > 0 ? product.colors[0] : "Standard"
    );
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    function handleEsc(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [product, onClose]);

  if (!product) return null;

  const isSoldOut = product.stock <= 0;
  const inCartCount = getQuantityInCartForProduct(product.id);
  const remainingAddable = Math.max(0, product.stock - inCartCount);
  const wishlisted = isInWishlist(product.id);
  const images = product.images?.length ? product.images : [""];

  function handleAddToBag() {
    if (isSoldOut || remainingAddable <= 0) return;
    addToCart(product, quantity, selectedColor, true);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-[#352D28]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
      onClick={onClose}
    >
      <div
        className="bg-[#FAF8F4] rounded-2xl max-w-3xl w-full overflow-hidden shadow-xl border border-[#352D28]/10 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-10 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full bg-[#FAF8F4]/90 text-[#352D28] hover:bg-[#F0EAE0] transition-colors border border-[#352D28]/10"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Gallery */}
          <div className="bg-[#F0EAE0]/50 p-4 sm:p-6 flex flex-col gap-3">
            <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#F0EAE0] relative">
              <ProductImage
                src={images[activeImage]}
                alt={product.name}
                title={product.name}
                loading="eager"
                className="w-full h-full object-cover"
              />
              {isSoldOut && (
                <span className="absolute top-3 left-3 bg-[#352D28] text-white text-[11px] tracking-[0.12em] uppercase px-2.5 py-1 rounded">
                  SOLD OUT
                </span>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`w-14 h-16 rounded-lg overflow-hidden border-2 transition-colors shrink-0 ${
                      activeImage === idx
                        ? "border-[#55443A]"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <ProductImage
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      title={product.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#81766C]">
                <span className="uppercase tracking-[0.12em]">
                  {product.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {isSoldOut
                    ? "Sold out"
                    : `${product.stock} in stock`}
                </span>
              </div>

              <h2 className="font-serif text-2xl text-[#352D28] mt-2 text-balance">
                {product.name}
              </h2>

              <p className="text-lg font-medium text-[#352D28] tabular-nums mt-2">
                {formatPrice(product.price)}
              </p>

              <p className="text-sm text-[#81766C] leading-relaxed mt-4">
                {product.description}
              </p>

              {product.colors && product.colors.length > 0 && (
                <div className="mt-5">
                  <p className="text-xs font-medium text-[#352D28] mb-2">
                    Color: <span className="text-[#81766C] font-normal">{selectedColor}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`px-3 py-1.5 rounded-lg text-xs border transition-colors ${
                          selectedColor === color
                            ? "border-[#55443A] bg-[#55443A] text-white"
                            : "border-[#352D28]/15 bg-[#FAF8F4] text-[#352D28] hover:bg-[#F0EAE0]"
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 pt-5 border-t border-[#352D28]/10 space-y-3">
              {!isSoldOut && (
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center border border-[#352D28]/15 rounded-lg bg-[#FAF8F4]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-[#352D28] hover:bg-[#F0EAE0] rounded-l-lg transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-sm font-medium tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) =>
                          Math.min(Math.max(1, remainingAddable), q + 1)
                        )
                      }
                      disabled={quantity >= remainingAddable}
                      aria-label="Increase quantity"
                      className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-[#352D28] hover:bg-[#F0EAE0] rounded-r-lg transition-colors disabled:opacity-40"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                    className={`min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border transition-colors ${
                      wishlisted
                        ? "border-[#D9B8AE] bg-[#D9B8AE]/30 text-[#352D28]"
                        : "border-[#352D28]/15 text-[#81766C] hover:text-[#352D28] hover:bg-[#F0EAE0]"
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${wishlisted ? "fill-[#55443A] text-[#55443A]" : ""}`}
                    />
                  </button>
                </div>
              )}

              <button
                type="button"
                disabled={isSoldOut || remainingAddable <= 0}
                onClick={handleAddToBag}
                className="w-full min-h-[46px] px-5 py-3 rounded-lg bg-[#55443A] text-white text-sm font-medium hover:bg-[#43352D] transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isSoldOut
                    ? "Sold Out"
                    : remainingAddable <= 0
                    ? "Maximum Stock in Bag"
                    : "Add to Bag"}
                </span>
              </button>

              <Link
                to={`/product/${product.id}`}
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-[#55443A] hover:underline"
              >
                <span>View Full Product Details</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
