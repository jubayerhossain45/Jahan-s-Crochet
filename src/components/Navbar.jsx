import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Heart, Menu, Search, ShoppingBag, ChevronDown, X } from "lucide-react";
import { storeConfig } from "../config/store";
import { getCategories } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import SearchBar from "./SearchBar";

export default function Navbar() {
  const { totalItems, openCart } = useCart();
  const { wishlistCount } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const categoriesRef = useRef(null);
  const location = useLocation();
  const categories = getCategories();

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setCategoriesOpen(false);
  }, [location.pathname, location.search]);

  // Close desktop categories dropdown on outside click
  useEffect(() => {
    function handleOutsideClick(e) {
      if (categoriesRef.current && !categoriesRef.current.contains(e.target)) {
        setCategoriesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `text-sm transition-colors whitespace-nowrap shrink-0 py-1 border-b ${
      isActive
        ? "text-[#352D28] font-medium border-[#55443A]"
        : "text-[#81766C] hover:text-[#352D28] border-transparent hover:border-[#D9B8AE]"
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#352D28]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-[#55443A] rounded-md"
          >
            <img
              src={storeConfig.logoPath}
              alt={`${storeConfig.brandName} emblem`}
              referrerPolicy="no-referrer"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border border-[#352D28]/15 shrink-0"
            />
            <span className="font-serif text-lg sm:text-xl font-medium tracking-tight text-[#352D28] whitespace-nowrap shrink-0">
              {storeConfig.brandName}
            </span>
          </Link>

          {/* Zone 2: Desktop Primary Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7"
          >
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/shop" className={navLinkClass}>
              Shop
            </NavLink>

            <div className="relative" ref={categoriesRef}>
              <button
                type="button"
                onClick={() => setCategoriesOpen((prev) => !prev)}
                aria-expanded={categoriesOpen}
                className="inline-flex items-center gap-1 text-sm text-[#81766C] hover:text-[#352D28] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#D9B8AE] focus-visible:outline-2 focus-visible:outline-[#55443A]"
              >
                <span>Categories</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    categoriesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {categoriesOpen && (
                <div className="absolute left-0 top-full mt-2 w-56 bg-[#FAF8F4] border border-[#352D28]/12 rounded-xl shadow-md py-2 z-50">
                  <Link
                    to="/shop"
                    className="block px-4 py-2 text-sm font-medium text-[#352D28] hover:bg-[#F0EAE0] transition-colors"
                  >
                    All Collection
                  </Link>
                  <div className="my-1 border-t border-[#352D28]/10" />
                  {categories.map((cat) => (
                    <Link
                      key={cat}
                      to={`/shop?category=${encodeURIComponent(cat)}`}
                      className="block px-4 py-2 text-sm text-[#81766C] hover:text-[#352D28] hover:bg-[#F0EAE0] transition-colors"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Zone 3: Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search collection"
              className="min-w-[42px] min-h-[42px] inline-flex items-center justify-center rounded-lg text-[#352D28] hover:bg-[#F0EAE0] transition-colors focus-visible:outline-2 focus-visible:outline-[#55443A]"
            >
              <Search className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlistCount} saved)`}
              className="relative min-w-[42px] min-h-[42px] inline-flex items-center justify-center rounded-lg text-[#352D28] hover:bg-[#F0EAE0] transition-colors focus-visible:outline-2 focus-visible:outline-[#55443A]"
            >
              <Heart className="w-[18px] h-[18px]" aria-hidden="true" />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#D9B8AE] text-[#352D28] text-[10px] font-semibold tabular-nums flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag (${totalItems} items)`}
              className="relative min-w-[42px] min-h-[42px] inline-flex items-center justify-center rounded-lg text-[#352D28] hover:bg-[#F0EAE0] transition-colors focus-visible:outline-2 focus-visible:outline-[#55443A]"
            >
              <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
              {totalItems > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#55443A] text-white text-[10px] font-semibold tabular-nums flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[#352D28] hover:bg-[#F0EAE0] transition-colors focus-visible:outline-2 focus-visible:outline-[#55443A]"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden bg-[#FAF8F4] border-t border-[#352D28]/10 px-4 py-4 space-y-1 max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <Link
              to="/"
              className="block px-3 py-3 rounded-lg text-base font-medium text-[#352D28] hover:bg-[#F0EAE0] transition-colors"
            >
              Home
            </Link>
            <Link
              to="/shop"
              className="block px-3 py-3 rounded-lg text-base font-medium text-[#352D28] hover:bg-[#F0EAE0] transition-colors"
            >
              Shop All
            </Link>

            <div className="px-3 py-2">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#81766C] mb-1.5">
                Categories
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    to={`/shop?category=${encodeURIComponent(cat)}`}
                    className="px-3 py-2.5 rounded-lg bg-[#F0EAE0]/65 text-sm text-[#352D28] hover:bg-[#F0EAE0] transition-colors truncate"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/about"
              className="block px-3 py-3 rounded-lg text-base font-medium text-[#352D28] hover:bg-[#F0EAE0] transition-colors"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className="block px-3 py-3 rounded-lg text-base font-medium text-[#352D28] hover:bg-[#F0EAE0] transition-colors"
            >
              Contact
            </Link>
            <Link
              to="/delivery-policy"
              className="block px-3 py-3 rounded-lg text-sm text-[#81766C] hover:bg-[#F0EAE0] hover:text-[#352D28] transition-colors"
            >
              Delivery Policy
            </Link>
          </nav>
        )}
      </header>

      <SearchBar isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
