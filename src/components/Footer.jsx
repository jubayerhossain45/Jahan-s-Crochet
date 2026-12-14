import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail, MessageCircle } from "lucide-react";
import { storeConfig } from "../config/store";
import { getCategories } from "../data/products";
import { buildWhatsAppChatUrl } from "./WhatsAppButton";

export default function Footer() {
  const categories = getCategories();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F0EAE0] text-[#352D28] border-t border-[#352D28]/10 mt-16 sm:mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src={storeConfig.logoPath}
                alt={`${storeConfig.brandName} emblem`}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border border-[#352D28]/15"
              />
              <span className="font-serif text-xl font-medium text-[#352D28]">
                {storeConfig.brandName}
              </span>
            </Link>
            <p className="text-sm text-[#81766C] leading-relaxed mt-3 max-w-xs">
              Thoughtfully handmade crochet bags, scarves, girls&apos; accessories, and cozy mufflers crafted one stitch at a time.
            </p>
            <div className="flex items-center gap-2.5 mt-5">
              <a
                href={storeConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-lg bg-[#FAF8F4] border border-[#352D28]/10 inline-flex items-center justify-center text-[#352D28] hover:bg-[#D9B8AE]/40 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={storeConfig.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-lg bg-[#FAF8F4] border border-[#352D28]/10 inline-flex items-center justify-center text-[#352D28] hover:bg-[#D9B8AE]/40 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppChatUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-lg bg-[#FAF8F4] border border-[#352D28]/10 inline-flex items-center justify-center text-[#352D28] hover:bg-[#D9B8AE]/40 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.14em] text-[#81766C] font-medium mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#352D28] hover:text-[#55443A] hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-[#352D28] hover:text-[#55443A] hover:underline">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="text-[#352D28] hover:text-[#55443A] hover:underline">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#352D28] hover:text-[#55443A] hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#352D28] hover:text-[#55443A] hover:underline">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/delivery-policy" className="text-[#352D28] hover:text-[#55443A] hover:underline">
                  Delivery Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Dynamic Categories */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.14em] text-[#81766C] font-medium mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(cat)}`}
                    className="text-[#352D28] hover:text-[#55443A] hover:underline"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.14em] text-[#81766C] font-medium mb-4">
              Get in Touch
            </h3>
            <div className="space-y-3 text-sm text-[#81766C]">
              <p className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#55443A]" aria-hidden="true" />
                <a
                  href={`mailto:${storeConfig.socialLinks.email}`}
                  className="text-[#352D28] hover:underline break-all"
                >
                  {storeConfig.socialLinks.email}
                </a>
              </p>
              <p className="text-xs leading-relaxed">
                {storeConfig.contactInfo.responseNote}
              </p>
              <Link
                to="/delivery-policy"
                className="inline-block text-xs font-medium text-[#55443A] underline underline-offset-4 pt-1"
              >
                Read Delivery Policy
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#352D28]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#81766C]">
          <p>
            &copy; {currentYear} {storeConfig.brandName}. All rights reserved.
          </p>
          <p>{storeConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
