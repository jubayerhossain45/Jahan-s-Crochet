import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { storeConfig } from "../config/store";
import { getCategories, products } from "../data/products";
import ProductGrid from "../components/ProductGrid";

const PRICE_RANGES = [
  { id: "all", label: "All Prices" },
  { id: "under-500", label: "Under ৳500" },
  { id: "500-1000", label: "৳500 – ৳1,000" },
  { id: "above-1000", label: "Above ৳1,000" },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const initialQuery = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [onlyInStock, setOnlyInStock] = useState(false);

  const categories = useMemo(() => ["All", ...getCategories()], []);

  useEffect(() => {
    document.title = `Shop — ${storeConfig.brandName}`;
  }, []);

  // Sync URL query params if changed externally (e.g. navbar dropdown or search)
  useEffect(() => {
    const urlCat = searchParams.get("category") || "All";
    const urlQ = searchParams.get("q") || "";
    setSelectedCategory(urlCat);
    setSearchQuery(urlQ);
  }, [searchParams]);

  function handleCategoryChange(cat) {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === "All") {
      next.delete("category");
    } else {
      next.set("category", cat);
    }
    setSearchParams(next, { replace: true });
  }

  function handleSearchChange(val) {
    setSearchQuery(val);
    const next = new URLSearchParams(searchParams);
    if (val.trim()) {
      next.set("q", val);
    } else {
      next.delete("q");
    }
    setSearchParams(next, { replace: true });
  }

  function resetAllFilters() {
    setSelectedCategory("All");
    setSearchQuery("");
    setPriceRange("all");
    setSortBy("newest");
    setOnlyInStock(false);
    setSearchParams({}, { replace: true });
  }

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }
      if (onlyInStock && item.stock <= 0) {
        return false;
      }
      if (q) {
        const matchesText =
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q);
        if (!matchesText) return false;
      }
      if (priceRange === "under-500" && item.price >= 500) return false;
      if (
        priceRange === "500-1000" &&
        (item.price < 500 || item.price > 1000)
      ) {
        return false;
      }
      if (priceRange === "above-1000" && item.price <= 1000) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else {
      sorted.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }
    return sorted;
  }, [selectedCategory, searchQuery, priceRange, sortBy, onlyInStock]);

  const hasActiveFilters =
    selectedCategory !== "All" ||
    searchQuery.trim() !== "" ||
    priceRange !== "all" ||
    onlyInStock;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Page Header */}
      <div className="pb-6 border-b border-[#352D28]/10">
        <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
          Handmade Collection
        </p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mt-1">
          <h1 className="font-serif text-3xl sm:text-4xl text-[#352D28]">
            {selectedCategory === "All" ? "Shop All Pieces" : selectedCategory}
          </h1>
          <p className="text-sm text-[#81766C] tabular-nums">
            Showing {filteredProducts.length} of {products.length} pieces
          </p>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="pt-6 pb-4 flex items-center gap-2 overflow-x-auto">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? "bg-[#55443A] text-white"
                  : "bg-[#F0EAE0]/70 text-[#352D28] hover:bg-[#F0EAE0]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Search, Price, Stock & Sort Controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pb-8">
        {/* Search Input */}
        <div className="md:col-span-5 relative">
          <Search
            className="w-4 h-4 text-[#81766C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search crochet pieces..."
            aria-label="Search products"
            className="w-full min-h-[44px] pl-10 pr-9 rounded-lg bg-[#FAF8F4] border border-[#352D28]/15 text-sm text-[#352D28] placeholder:text-[#81766C]/70 focus:outline-2 focus:outline-[#55443A]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => handleSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#81766C] hover:text-[#352D28]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Price Filter */}
        <div className="md:col-span-3">
          <label htmlFor="price-filter" className="sr-only">
            Filter by price
          </label>
          <select
            id="price-filter"
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="w-full min-h-[44px] px-3.5 rounded-lg bg-[#FAF8F4] border border-[#352D28]/15 text-sm text-[#352D28] focus:outline-2 focus:outline-[#55443A]"
          >
            {PRICE_RANGES.map((range) => (
              <option key={range.id} value={range.id}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div className="md:col-span-2">
          <label htmlFor="sort-products" className="sr-only">
            Sort products
          </label>
          <select
            id="sort-products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full min-h-[44px] px-3.5 rounded-lg bg-[#FAF8F4] border border-[#352D28]/15 text-sm text-[#352D28] focus:outline-2 focus:outline-[#55443A]"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {/* In Stock Toggle */}
        <div className="md:col-span-2 flex items-center">
          <label className="w-full min-h-[44px] px-3.5 rounded-lg bg-[#FAF8F4] border border-[#352D28]/15 flex items-center gap-2 text-sm text-[#352D28] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => setOnlyInStock(e.target.checked)}
              className="w-4 h-4 accent-[#55443A]"
            />
            <span className="truncate">In Stock Only</span>
          </label>
        </div>
      </div>

      {/* Results or Empty State */}
      {filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} />
      ) : (
        <div className="py-16 px-4 text-center rounded-2xl bg-[#F0EAE0]/50 border border-[#352D28]/10">
          <SlidersHorizontal
            className="w-8 h-8 text-[#81766C] mx-auto mb-3"
            aria-hidden="true"
          />
          <h2 className="font-serif text-xl text-[#352D28]">
            No matching handmade pieces found
          </h2>
          <p className="text-sm text-[#81766C] mt-2 max-w-md mx-auto">
            Try clearing one of your filters or exploring all categories in the collection.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#55443A] text-white text-sm font-medium hover:bg-[#43352D] transition-colors"
            >
              Reset All Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
