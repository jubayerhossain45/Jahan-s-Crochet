import { useState } from "react";

/**
 * Resilient product image component with graceful boutique placeholder fallback
 * if an image path in src/data/products.js has not been added yet.
 */
export default function ProductImage({
  src,
  alt,
  className = "",
  loading = "lazy",
  title = "Handmade Crochet",
}) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F0EAE0] text-[#81766C] p-6 text-center select-none ${className}`}
        role="img"
        aria-label={alt || title}
      >
        <svg
          width="44"
          height="44"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-60"
        >
          <circle
            cx="24"
            cy="24"
            r="17"
            stroke="#55443A"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <path
            d="M14 21C19 17 29 17 34 21M14 27C19 31 29 31 34 27"
            stroke="#55443A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <p className="font-serif text-sm text-[#352D28] line-clamp-2">{title}</p>
        <p className="text-[11px] tracking-wider uppercase mt-1 opacity-80">
          Photo Placeholder
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
