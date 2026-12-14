import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getProductById } from "../data/products";

const WISHLIST_STORAGE_KEY = "jahans_crochet_wishlist_v1";

const WishlistContext = createContext(null);

function loadStoredWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }) {
  const [wishlistIds, setWishlistIds] = useState(loadStoredWishlist);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [wishlistIds]);

  const wishlistItems = useMemo(() => {
    return wishlistIds
      .map((id) => getProductById(id))
      .filter((product) => product !== null);
  }, [wishlistIds]);

  function isInWishlist(productId) {
    return wishlistIds.some((id) => String(id) === String(productId));
  }

  function toggleWishlist(productId) {
    setWishlistIds((prev) => {
      const exists = prev.some((id) => String(id) === String(productId));
      if (exists) {
        return prev.filter((id) => String(id) !== String(productId));
      }
      return [...prev, productId];
    });
  }

  function removeFromWishlist(productId) {
    setWishlistIds((prev) =>
      prev.filter((id) => String(id) !== String(productId))
    );
  }

  const value = {
    wishlistIds,
    wishlistItems,
    wishlistCount: wishlistItems.length,
    isInWishlist,
    toggleWishlist,
    removeFromWishlist,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return ctx;
}
