import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getProductById } from "../data/products";

const CART_STORAGE_KEY = "jahans_crochet_cart_v1";

const CartContext = createContext(null);

function loadStoredCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        item.productId !== undefined &&
        typeof item.quantity === "number" &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [rawItems, setRawItems] = useState(loadStoredCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(rawItems));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [rawItems]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 3200);
    return () => clearTimeout(timer);
  }, [notice]);

  // Enrich stored cart rows with live product catalog data
  const items = useMemo(() => {
    return rawItems
      .map((entry) => {
        const product = getProductById(entry.productId);
        if (!product) return null;
        const safeColor =
          entry.selectedColor ||
          (product.colors && product.colors.length > 0 ? product.colors[0] : "Standard");
        const safeQty =
          product.stock > 0 ? Math.min(entry.quantity, product.stock) : 0;
        return {
          key: `${product.id}__${safeColor}`,
          productId: product.id,
          selectedColor: safeColor,
          quantity: safeQty,
          product,
        };
      })
      .filter((item) => item && item.quantity > 0);
  }, [rawItems]);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  function getQuantityInCartForProduct(productId, currentList = rawItems) {
    return currentList
      .filter((entry) => String(entry.productId) === String(productId))
      .reduce((sum, entry) => sum + entry.quantity, 0);
  }

  function addToCart(product, quantity = 1, selectedColor = "", openDrawer = true) {
    if (!product || product.stock <= 0) {
      setNotice("This piece is currently sold out.");
      return false;
    }

    const chosenColor =
      selectedColor ||
      (product.colors && product.colors.length > 0 ? product.colors[0] : "Standard");

    let added = false;

    setRawItems((prev) => {
      const totalForProduct = getQuantityInCartForProduct(product.id, prev);
      const remainingStock = Math.max(0, product.stock - totalForProduct);

      if (remainingStock <= 0) {
        setNotice(`Maximum available stock (${product.stock}) is already in your bag.`);
        return prev;
      }

      const qtyToAdd = Math.min(quantity, remainingStock);
      added = true;

      if (qtyToAdd < quantity) {
        setNotice(`Added ${qtyToAdd} to bag (only ${product.stock} total in stock).`);
      } else {
        setNotice(`Added "${product.name}" to your bag.`);
      }

      const existingIndex = prev.findIndex(
        (entry) =>
          String(entry.productId) === String(product.id) &&
          entry.selectedColor === chosenColor
      );

      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + qtyToAdd,
        };
        return updated;
      }

      return [
        ...prev,
        {
          productId: product.id,
          selectedColor: chosenColor,
          quantity: qtyToAdd,
        },
      ];
    });

    if (openDrawer && product.stock > 0) {
      setIsCartOpen(true);
    }

    return added;
  }

  function updateQuantity(itemKey, newQuantity) {
    const [productIdStr, ...colorParts] = itemKey.split("__");
    const color = colorParts.join("__");
    const product = getProductById(productIdStr);

    if (!product || product.stock <= 0 || newQuantity <= 0) {
      removeFromCart(itemKey);
      return;
    }

    setRawItems((prev) => {
      const otherColorsQty = prev
        .filter(
          (entry) =>
            String(entry.productId) === String(product.id) &&
            entry.selectedColor !== color
        )
        .reduce((sum, entry) => sum + entry.quantity, 0);

      const maxAllowedForThisColor = Math.max(0, product.stock - otherColorsQty);
      const clampedQty = Math.min(newQuantity, maxAllowedForThisColor);

      if (newQuantity > maxAllowedForThisColor) {
        setNotice(`Only ${product.stock} available in stock for "${product.name}".`);
      }

      if (clampedQty <= 0) {
        return prev.filter(
          (entry) =>
            !(
              String(entry.productId) === String(product.id) &&
              entry.selectedColor === color
            )
        );
      }

      return prev.map((entry) =>
        String(entry.productId) === String(product.id) &&
        entry.selectedColor === color
          ? { ...entry, quantity: clampedQty }
          : entry
      );
    });
  }

  function removeFromCart(itemKey) {
    const [productIdStr, ...colorParts] = itemKey.split("__");
    const color = colorParts.join("__");

    setRawItems((prev) =>
      prev.filter(
        (entry) =>
          !(
            String(entry.productId) === String(productIdStr) &&
            entry.selectedColor === color
          )
      )
    );
  }

  function clearCart() {
    setRawItems([]);
  }

  const value = {
    items,
    totalItems,
    subtotal,
    isCartOpen,
    notice,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getQuantityInCartForProduct,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
