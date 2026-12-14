import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProductImage from "./ProductImage";

export default function CategoryCard({
  title,
  itemCount,
  imageSrc,
  description,
}) {
  return (
    <Link
      to={`/shop?category=${encodeURIComponent(title)}`}
      className="group block bg-[#FAF8F4] rounded-xl border border-[#352D28]/10 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-[#55443A]"
    >
      <div className="aspect-[4/3] bg-[#F0EAE0] overflow-hidden relative">
        <ProductImage
          src={imageSrc}
          alt={title}
          title={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-serif text-base sm:text-lg text-[#352D28] truncate">
            {title}
          </h3>
          <p className="text-xs text-[#81766C] mt-0.5 truncate">
            {description || `${itemCount} ${itemCount === 1 ? "piece" : "pieces"}`}
          </p>
        </div>
        <span className="w-9 h-9 rounded-full bg-[#F0EAE0] text-[#352D28] inline-flex items-center justify-center shrink-0 group-hover:bg-[#55443A] group-hover:text-white transition-colors">
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
