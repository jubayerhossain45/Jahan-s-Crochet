import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, ArrowRight } from "lucide-react";
import { products } from "../data/products";
import { formatPrice } from "../config/store";
import ProductImage from "./ProductImage";

export default function SearchBar({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(trimmed) ||
            p.category.toLowerCase().includes(trimmed) ||
            p.description.toLowerCase().includes(trimmed)
        )
        .slice(0, 5)
    : [];

  function handleSubmit(e) {
    e.preventDefault();
    const target = query.trim()
      ? `/shop?q=${encodeURIComponent(query.trim())}`
      : "/shop";
    onClose();
    navigate(target);
  }

  function handleSelectProduct(id) {
    onClose();
    navigate(`/product/${id}`);
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-[#352D28]/30 backdrop-blur-[2px] flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF8F4] border-b border-[#352D28]/10 shadow-sm w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5">
          <form onSubmit={handleSubmit} className="flex items-center gap-3">
            <Search className="w-5 h-5 text-[#81766C] shrink-0" aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search crochet bags, scarves, mufflers, accessories..."
              className="w-full bg-transparent text-base text-[#352D28] placeholder:text-[#81766C]/70 focus:outline-none py-2"
            />
            {query && (
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#55443A] text-white text-xs font-medium hover:bg-[#43352D] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Search</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="p-2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-[#81766C] hover:text-[#352D28] hover:bg-[#F0EAE0] transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </form>

          {trimmed && (
            <div className="mt-4 pt-4 border-t border-[#352D28]/10">
              {matches.length > 0 ? (
                <div className="space-y-2">
                  <p className="text-xs text-[#81766C] mb-2">
                    Matching pieces
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {matches.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => handleSelectProduct(product.id)}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#F0EAE0]/70 transition-colors text-left w-full"
                      >
                        <div className="w-12 h-14 rounded overflow-hidden bg-[#F0EAE0] shrink-0">
                          <ProductImage
                            src={product.images?.[0]}
                            alt={product.name}
                            title={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-[#352D28] truncate">
                            {product.name}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-[#81766C] mt-0.5">
                            <span>{product.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums text-[#352D28] font-medium">
                              {formatPrice(product.price)}
                            </span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="mt-2 text-xs font-medium text-[#55443A] hover:underline inline-flex items-center gap-1 py-1"
                  >
                    <span>View all results in Shop</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <p className="text-sm text-[#81766C] py-2">
                  No crochet pieces matched &ldquo;{query}&rdquo;. Try browsing all items in the Shop.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
