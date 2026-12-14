import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Zap,
} from "lucide-react";
import { formatPrice, storeConfig } from "../config/store";
import { getProductById, products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import ProductImage from "../components/ProductImage";
import ProductGrid from "../components/ProductGrid";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);

  const { addToCart, getQuantityInCartForProduct } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (product) {
      document.title = `${product.name} — ${storeConfig.brandName}`;
      setActiveImage(0);
      setSelectedColor(
        product.colors && product.colors.length > 0 ? product.colors[0] : "Standard"
      );
      setQuantity(1);
    } else {
      document.title = `Product Not Found — ${storeConfig.brandName}`;
    }
  }, [id, product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = products.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    const others = products.filter(
      (p) => p.id !== product.id && p.category !== product.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="font-serif text-3xl text-[#352D28]">Piece Not Found</h1>
        <p className="text-sm text-[#81766C] mt-3">
          This handmade item may have been removed or updated in our catalog.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-lg bg-[#55443A] text-white text-sm font-medium hover:bg-[#43352D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Shop</span>
        </Link>
      </div>
    );
  }

  const isSoldOut = product.stock <= 0;
  const inCartCount = getQuantityInCartForProduct(product.id);
  const remainingAddable = Math.max(0, product.stock - inCartCount);
  const wishlisted = isInWishlist(product.id);
  const images = product.images?.length ? product.images : [""];

  function handleAddToBag() {
    if (isSoldOut || remainingAddable <= 0) return;
    addToCart(product, quantity, selectedColor, true);
  }

  function handleBuyNow() {
    if (isSoldOut) return;
    if (remainingAddable > 0) {
      addToCart(product, quantity, selectedColor, false);
    }
    navigate("/checkout");
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#81766C]">
        <Link to="/" className="hover:text-[#352D28]">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          to={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-[#352D28]"
        >
          {product.category}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#352D28] truncate">{product.name}</span>
      </nav>

      {/* Main Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#F0EAE0] border border-[#352D28]/10 relative">
            <ProductImage
              src={images[activeImage]}
              alt={`${product.name} view ${activeImage + 1}`}
              title={product.name}
              loading="eager"
              className="w-full h-full object-cover"
            />
            {isSoldOut && (
              <span className="absolute top-4 left-4 bg-[#352D28] text-white text-xs font-medium tracking-[0.12em] uppercase px-3 py-1.5 rounded">
                SOLD OUT
              </span>
            )}
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  aria-label={`Select image ${idx + 1}`}
                  className={`aspect-[4/5] rounded-xl overflow-hidden border-2 transition-all ${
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

        {/* Right: Details & Purchase Controls */}
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <div className="flex items-center gap-2 text-xs text-[#81766C]">
            <span className="uppercase tracking-[0.14em]">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className={isSoldOut ? "text-[#352D28] font-medium" : ""}>
              {isSoldOut
                ? "Currently Sold Out"
                : `${product.stock} available in stock`}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl text-[#352D28] mt-2 text-balance">
            {product.name}
          </h1>

          <p className="text-2xl font-medium text-[#352D28] tabular-nums mt-3">
            {formatPrice(product.price)}
          </p>

          <p className="text-sm sm:text-base text-[#81766C] leading-relaxed mt-5">
            {product.description}
          </p>

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="mt-6 pt-6 border-t border-[#352D28]/10">
              <p className="text-xs font-medium text-[#352D28] mb-2.5">
                Available Color:{" "}
                <span className="font-normal text-[#81766C]">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm border transition-colors ${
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

          {/* Quantity & Actions */}
          <div className="mt-6 pt-6 border-t border-[#352D28]/10 space-y-4">
            {!isSoldOut && (
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#352D28] mb-1.5">
                    Quantity
                  </p>
                  <div className="inline-flex items-center border border-[#352D28]/15 rounded-lg bg-[#FAF8F4]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#352D28] hover:bg-[#F0EAE0] rounded-l-lg transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 text-sm font-medium tabular-nums">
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
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#352D28] hover:bg-[#F0EAE0] rounded-r-lg transition-colors disabled:opacity-35 disabled:cursor-not-allowed"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {inCartCount > 0 && (
                  <p className="text-xs text-[#81766C]">
                    Already in bag: <span className="tabular-nums font-medium text-[#352D28]">{inCartCount}</span>
                  </p>
                )}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                disabled={isSoldOut || remainingAddable <= 0}
                onClick={handleAddToBag}
                className="flex-1 min-h-[48px] px-6 py-3 rounded-lg bg-[#55443A] text-white text-sm font-medium hover:bg-[#43352D] transition-colors inline-flex items-center justify-center gap-2 disabled:bg-[#F0EAE0] disabled:text-[#81766C] disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isSoldOut
                    ? "SOLD OUT"
                    : remainingAddable <= 0
                    ? "Maximum Stock in Bag"
                    : "Add to Bag"}
                </span>
              </button>

              <button
                type="button"
                disabled={isSoldOut}
                onClick={handleBuyNow}
                className="flex-1 min-h-[48px] px-6 py-3 rounded-lg border border-[#55443A] bg-[#FAF8F4] text-[#352D28] text-sm font-medium hover:bg-[#F0EAE0] transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-45 disabled:cursor-not-allowed"
              >
                <Zap className="w-4 h-4" aria-hidden="true" />
                <span>{isSoldOut ? "Unavailable" : "Buy Now"}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
                className={`min-w-[48px] min-h-[48px] inline-flex items-center justify-center rounded-lg border transition-colors ${
                  wishlisted
                    ? "border-[#D9B8AE] bg-[#D9B8AE]/30 text-[#352D28]"
                    : "border-[#352D28]/15 text-[#352D28] hover:bg-[#F0EAE0]"
                }`}
              >
                <Heart
                  className={`w-5 h-5 ${wishlisted ? "fill-[#55443A] text-[#55443A]" : ""}`}
                />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#F0EAE0]/65 border border-[#352D28]/10 text-xs text-[#81766C] space-y-1.5">
              <p className="text-[#352D28] font-medium">
                Handmade Order Note
              </p>
              <p>
                Orders are finalized personally through WhatsApp so we can confirm stock, delivery timing, and your preferred payment method.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#352D28]/10">
          <div className="flex items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
                You May Also Love
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#352D28] mt-1">
                Related Pieces
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-sm font-medium text-[#55443A] hover:underline whitespace-nowrap"
            >
              View All
            </Link>
          </div>
          <ProductGrid products={relatedProducts} />
        </section>
      )}
    </div>
  );
}
