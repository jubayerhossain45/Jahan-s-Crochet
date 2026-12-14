import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { formatPrice, storeConfig } from "../config/store";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import ProductImage from "../components/ProductImage";

export default function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart, getQuantityInCartForProduct } = useCart();

  useEffect(() => {
    document.title = `Wishlist — ${storeConfig.brandName}`;
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="pb-6 border-b border-[#352D28]/10">
        <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
          Saved Favorites
        </p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mt-1">
          <h1 className="font-serif text-3xl sm:text-4xl text-[#352D28]">
            Your Wishlist
          </h1>
          <p className="text-sm text-[#81766C] tabular-nums">
            {wishlistItems.length} {wishlistItems.length === 1 ? "piece" : "pieces"} saved
          </p>
        </div>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="py-16 px-4 text-center rounded-2xl bg-[#F0EAE0]/50 border border-[#352D28]/10 mt-8">
          <div className="w-14 h-14 rounded-full bg-[#FAF8F4] border border-[#352D28]/10 flex items-center justify-center mx-auto mb-4">
            <Heart className="w-6 h-6 text-[#81766C]" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-2xl text-[#352D28]">
            No favorites saved yet
          </h2>
          <p className="text-sm text-[#81766C] mt-2 max-w-md mx-auto">
            Tap the heart icon on any crochet piece to keep your favorite styles saved here across visits.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#55443A] text-white text-sm font-medium hover:bg-[#43352D] transition-colors"
          >
            <span>Browse Collection</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6 mt-8">
          {wishlistItems.map((product) => {
            const isSoldOut = product.stock <= 0;
            const inCart = getQuantityInCartForProduct(product.id);
            const atLimit = !isSoldOut && inCart >= product.stock;

            return (
              <article
                key={product.id}
                className="flex flex-col bg-[#FAF8F4] rounded-xl border border-[#352D28]/10 overflow-hidden"
              >
                <div className="relative aspect-[4/5] bg-[#F0EAE0]">
                  <Link to={`/product/${product.id}`} className="block w-full h-full">
                    <ProductImage
                      src={product.images?.[0]}
                      alt={product.name}
                      title={product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  {isSoldOut && (
                    <span className="absolute top-2.5 left-2.5 bg-[#352D28] text-white text-[10px] tracking-[0.12em] uppercase px-2.5 py-1 rounded">
                      SOLD OUT
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="absolute top-2 right-2 min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-full bg-[#FAF8F4]/90 text-[#352D28] hover:bg-[#F0EAE0] transition-colors border border-[#352D28]/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.1em] text-[#81766C]">
                      {product.category}
                    </p>
                    <Link
                      to={`/product/${product.id}`}
                      className="font-serif text-[15px] sm:text-base text-[#352D28] hover:underline mt-1 block line-clamp-2"
                    >
                      {product.name}
                    </Link>
                    <p className="text-sm font-medium text-[#352D28] tabular-nums mt-1.5">
                      {formatPrice(product.price)}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={isSoldOut || atLimit}
                    onClick={() =>
                      addToCart(product, 1, product.colors?.[0] || "Standard", true)
                    }
                    className="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#55443A] text-white text-xs sm:text-sm font-medium hover:bg-[#43352D] transition-colors inline-flex items-center justify-center gap-1.5 disabled:bg-[#F0EAE0] disabled:text-[#81766C] disabled:cursor-not-allowed"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {isSoldOut
                        ? "Sold Out"
                        : atLimit
                        ? "Max in Bag"
                        : "Add to Bag"}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
