import { Link } from "react-router-dom";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { formatPrice } from "../config/store";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import ProductImage from "./ProductImage";

export default function ProductCard({ product, onQuickView }) {
  const { addToCart, getQuantityInCartForProduct } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const isSoldOut = product.stock <= 0;
  const inCart = getQuantityInCartForProduct(product.id);
  const atStockLimit = !isSoldOut && inCart >= product.stock;
  const wishlisted = isInWishlist(product.id);

  function handleQuickAdd(e) {
    e.preventDefault();
    e.stopPropagation();
    if (isSoldOut || atStockLimit) return;
    addToCart(product, 1, product.colors?.[0] || "Standard", true);
  }

  function handleToggleWishlist(e) {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  }

  function handleQuickViewClick(e) {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(product);
    }
  }

  return (
    <article className="group flex flex-col bg-[#FAF8F4] rounded-xl border border-[#352D28]/8 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Product Image Area */}
      <div className="relative aspect-[4/5] bg-[#F0EAE0]/65 overflow-hidden">
        <Link
          to={`/product/${product.id}`}
          className="block w-full h-full focus-visible:outline-2 focus-visible:outline-[#55443A]"
        >
          <ProductImage
            src={product.images?.[0]}
            alt={product.name}
            title={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {isSoldOut && (
          <span className="absolute top-2.5 left-2.5 bg-[#352D28] text-white text-[10px] sm:text-[11px] font-medium tracking-[0.12em] uppercase px-2.5 py-1 rounded">
            SOLD OUT
          </span>
        )}

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-2 right-2 min-w-[38px] min-h-[38px] sm:min-w-[40px] sm:min-h-[40px] inline-flex items-center justify-center rounded-full bg-[#FAF8F4]/90 backdrop-blur-xs text-[#352D28] hover:bg-[#FAF8F4] transition-colors border border-[#352D28]/10 focus-visible:outline-2 focus-visible:outline-[#55443A]"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              wishlisted ? "fill-[#55443A] text-[#55443A]" : "text-[#352D28]"
            }`}
            aria-hidden="true"
          />
        </button>

        {/* Quick View Button */}
        {onQuickView && (
          <button
            type="button"
            onClick={handleQuickViewClick}
            aria-label={`Quick view ${product.name}`}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8F4]/95 text-[#352D28] text-xs font-medium border border-[#352D28]/10 shadow-xs opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-150 absolute bottom-2.5 left-2.5 hover:bg-[#F0EAE0]"
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Quick View</span>
          </button>
        )}
      </div>

      {/* Product Details */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-center flex-wrap gap-x-1.5 gap-y-0.5 text-[11px] text-[#81766C]">
            <span className="uppercase tracking-[0.08em] truncate max-w-[130px] sm:max-w-none">
              {product.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className={isSoldOut ? "text-[#352D28] font-medium" : ""}>
              {isSoldOut
                ? "Sold out"
                : product.stock <= 3
                ? `Only ${product.stock} left`
                : "In stock"}
            </span>
          </div>

          <Link
            to={`/product/${product.id}`}
            className="block mt-1.5 font-serif text-[15px] sm:text-base leading-snug text-[#352D28] hover:text-[#55443A] transition-colors line-clamp-2"
          >
            {product.name}
          </Link>

          <p className="mt-1.5 text-[15px] font-medium text-[#352D28] tabular-nums">
            {formatPrice(product.price)}
          </p>
        </div>

        {/* Action Row */}
        <div className="flex items-center gap-1.5 pt-1">
          <button
            type="button"
            disabled={isSoldOut || atStockLimit}
            onClick={handleQuickAdd}
            className="flex-1 min-h-[40px] sm:min-h-[42px] px-3 py-2 rounded-lg bg-[#55443A] text-white text-xs sm:text-[13px] font-medium hover:bg-[#43352D] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap disabled:bg-[#F0EAE0] disabled:text-[#81766C] disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#55443A]"
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {isSoldOut
                ? "Sold Out"
                : atStockLimit
                ? "Max in Bag"
                : "Add to Bag"}
            </span>
          </button>

          {onQuickView && (
            <button
              type="button"
              onClick={handleQuickViewClick}
              aria-label={`Quick view ${product.name}`}
              className="sm:hidden min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg border border-[#352D28]/15 text-[#352D28] hover:bg-[#F0EAE0] transition-colors shrink-0"
            >
              <Eye className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
