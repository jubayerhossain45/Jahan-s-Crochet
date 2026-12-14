import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Feather, Heart, ShieldCheck, Sparkles } from "lucide-react";
import { storeConfig } from "../config/store";
import WhatsAppButton from "../components/WhatsAppButton";

const BRAND_VALUES = [
  {
    icon: Feather,
    title: "Patience in Every Stitch",
    description:
      "Handmade crochet cannot be rushed. Each bag, scarf, and accessory is built loop by loop for even tension and long-lasting shape.",
  },
  {
    icon: Sparkles,
    title: "Warm, Minimalist Aesthetics",
    description:
      "We favor calm neutral palettes, dusty rose accents, and tactile stitches that pair effortlessly with everyday wardrobes.",
  },
  {
    icon: ShieldCheck,
    title: "Thoughtful Material Selection",
    description:
      "Yarns are chosen for softness, breathability, and durability so each piece feels gentle to wear and holds up over time.",
  },
  {
    icon: Heart,
    title: "Personal Boutique Service",
    description:
      "Every order is reviewed and confirmed directly through WhatsApp so customers always feel supported.",
  },
];

export default function About() {
  useEffect(() => {
    document.title = `About Us — ${storeConfig.brandName}`;
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-14 sm:space-y-18">
      {/* Brand Introduction */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-center">
        <div className="md:col-span-5">
          <div className="aspect-square max-w-sm mx-auto rounded-2xl overflow-hidden bg-[#F0EAE0] border border-[#352D28]/10 shadow-sm">
            <img
              src={storeConfig.logoPath}
              alt={`${storeConfig.brandName} emblem`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-7">
          <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
            About {storeConfig.brandName}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#352D28] mt-2 text-balance">
            Crochet, Create, Love.
          </h1>
          <p className="text-base text-[#81766C] leading-relaxed mt-4">
            {storeConfig.brandName} is an independent handmade crochet boutique dedicated to creating cozy, practical, and timeless pieces—from structured crochet bags and delicate scarves to girls&apos; hair accessories and warm mufflers.
          </p>
          <p className="text-xs text-[#81766C] mt-3 italic">
            [Editable Story Note: Customize the sections below in src/pages/About.jsx with your own studio journey whenever ready.]
          </p>
        </div>
      </section>

      {/* Handmade Philosophy & Craftsmanship */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-10 border-t border-[#352D28]/10">
        <div className="p-6 sm:p-8 rounded-2xl bg-[#F0EAE0]/60 border border-[#352D28]/10">
          <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
            01. Handmade Philosophy
          </p>
          <h2 className="font-serif text-2xl text-[#352D28] mt-2">
            Crafted Slowly, Meant to Last
          </h2>
          <p className="text-sm sm:text-base text-[#81766C] leading-relaxed mt-3">
            [Editable Placeholder] Unlike factory-knitted items, genuine crochet can only be made by hand. Our philosophy celebrates unhurried craftsmanship, warm textures, and pieces designed to bring comfort to your daily routine or become a heartfelt gift for someone special.
          </p>
        </div>

        <div className="p-6 sm:p-8 rounded-2xl bg-[#F0EAE0]/60 border border-[#352D28]/10">
          <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
            02. Why We Started
          </p>
          <h2 className="font-serif text-2xl text-[#352D28] mt-2">
            Sharing Warmth Through Yarn
          </h2>
          <p className="text-sm sm:text-base text-[#81766C] leading-relaxed mt-3">
            [Editable Placeholder] Replace this paragraph with your personal story—what inspired your first crochet hook and yarn project, and how {storeConfig.brandName} grew into a space to share handmade accessories with customers across the country.
          </p>
        </div>
      </section>

      {/* Our Craftsmanship */}
      <section className="pt-4">
        <div className="max-w-2xl mb-8">
          <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
            03. Brand Values
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#352D28] mt-1">
            What Guides Every Piece
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {BRAND_VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="p-6 rounded-xl bg-[#FAF8F4] border border-[#352D28]/10"
              >
                <div className="w-10 h-10 rounded-lg bg-[#F0EAE0] text-[#55443A] flex items-center justify-center mb-3.5">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-lg text-[#352D28]">
                  {val.title}
                </h3>
                <p className="text-sm text-[#81766C] leading-relaxed mt-2">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="p-7 sm:p-10 rounded-2xl bg-[#F0EAE0] border border-[#352D28]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-serif text-2xl text-[#352D28]">
            Explore Our Latest Handmade Pieces
          </h2>
          <p className="text-sm text-[#81766C] mt-1">
            Browse the collection or reach out directly on WhatsApp for custom color questions.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/shop"
            className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#55443A] text-white text-sm font-medium hover:bg-[#43352D] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
          >
            <span>Shop Collection</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <WhatsAppButton label="Message Us" variant="secondary" />
        </div>
      </section>
    </div>
  );
}
