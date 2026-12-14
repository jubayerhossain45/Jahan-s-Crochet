import { useState } from "react";
import ProductCard from "./ProductCard";
import QuickViewModal from "./QuickViewModal";

export default function ProductGrid({ products, columnsClass = "" }) {
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  if (!products || products.length === 0) {
    return null;
  }

  return (
    <>
      <div
        className={
          columnsClass ||
          "grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-7"
        }
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={(p) => setQuickViewProduct(p)}
          />
        ))}
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
}
