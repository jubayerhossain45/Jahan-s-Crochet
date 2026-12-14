import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  Instagram,
  Sparkles,
  Check,
  ShieldCheck,
  Feather,
} from "lucide-react";
import { storeConfig } from "../config/store";
import { getCategories, products } from "../data/products";
import CategoryCard from "../components/CategoryCard";
import ProductGrid from "../components/ProductGrid";
import ProductImage from "../components/ProductImage";

const CATEGORY_DESCRIPTIONS = {
  "Crochet Bags": "Everyday totes & woven pouches",
  Scarves: "Delicate drapes & scalloped wraps",
  "Girls' Accessories": "Hair bows, scrunchies & headbands",
  Mufflers: "Cozy textured winter warmth",
};

const WHY_CHOOSE_ITEMS = [
  {
    icon: Feather,
    title: "Handmade with Care",
    description:
      "Every piece is crocheted slowly by hand, ensuring thoughtful attention to tension, finishing, and stitch balance.",
  },
  {
    icon: Sparkles,
    title: "Unique Designs",
    description:
      "Small-batch silhouettes and timeless colorways created to feel personal rather than mass-produced.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Materials",
    description:
      "Soft cotton-blend and cozy yarns selected for gentle skin feel, structure, and everyday durability.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description:
      "Crafted to be worn, gifted, and treasured—with responsive WhatsApp care for every order.",
  },
];

const SAMPLE_REVIEWS = [
  {
    name: "Nusrat Jahan",
    location: "Dhaka · Verified Order Note",
    quote:
      "The daisy tote feels so sturdy yet lightweight. You can truly tell every square was stitched with patience and care.",
    item: "Ivory Daisy Crochet Tote Bag",
  },
  {
    name: "Tasnim Rahman",
    location: "Chattogram · Verified Order Note",
    quote:
      "Ordered the dusty rose pouch and scrunchie set as a birthday gift—warm tones, neat finishing, and lovely packaging.",
    item: "Dusty Rose Crossbody Pouch",
  },
  {
    name: "Farhana Akter",
    location: "Sylhet · Verified Order Note",
    quote:
      "Softest ribbed muffler for winter mornings. Ordering via WhatsApp was quick, clear, and personal.",
    item: "Ribbed Espresso Winter Muffler",
  },
];

export default function Home() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  useEffect(() => {
    document.title = `${storeConfig.brandName} — ${storeConfig.tagline}`;
  }, []);

  const categories = getCategories();
  const categoryCards = categories.map((cat) => {
    const matching = products.filter((p) => p.category === cat);
    return {
      title: cat,
      itemCount: matching.length,
      imageSrc: matching[0]?.images?.[0] || "",
      description: CATEGORY_DESCRIPTIONS[cat],
    };
  });

  const bestSellers = products.filter((p) => p.featured).slice(0, 6);
  const galleryItems = products.slice(0, 4);

  function handleNewsletterSubmit(e) {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubmitted(true);
    setNewsletterEmail("");
  }

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-14 sm:pt-14 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Hero Copy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.16em] text-[#81766C] mb-3">
              {storeConfig.brandName} · Handmade Boutique
            </p>
            <h1 className="font-serif text-[clamp(2.25rem,4.5vw,3.6rem)] leading-[1.12] text-[#352D28] text-balance">
              Made with Love, Crafted by Hand.
            </h1>
            <p className="text-base sm:text-lg text-[#81766C] leading-relaxed mt-5 max-w-xl">
              Discover small-batch crochet bags, delicate scarves, girls&apos; accessories, and cozy mufflers—thoughtfully stitched for warmth, texture, and everyday elegance.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mt-8">
              <Link
                to="/shop"
                className="min-h-[46px] px-6 py-3 rounded-lg bg-[#55443A] text-white text-sm font-medium hover:bg-[#43352D] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="min-h-[46px] px-6 py-3 rounded-lg border border-[#352D28]/20 bg-[#FAF8F4] text-[#352D28] text-sm font-medium hover:bg-[#F0EAE0] transition-colors inline-flex items-center justify-center whitespace-nowrap"
              >
                Our Story
              </Link>
            </div>
          </div>

          {/* Hero Visual Composition */}
          <div className="lg:col-span-6">
            <div className="bg-[#F0EAE0] rounded-2xl p-5 sm:p-7 h-full flex flex-col justify-between border border-[#352D28]/10">
              <div className="grid grid-cols-2 gap-3.5 sm:gap-4 items-center">
                <div className="aspect-square rounded-2xl overflow-hidden bg-[#FAF8F4] shadow-sm border border-[#352D28]/8">
                  <img
                    src={storeConfig.logoPath}
                    alt="Jahan's Crochet brand emblem featuring crochet bunny, pink yarn, and hook"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#FAF8F4] shadow-sm border border-[#352D28]/8">
                  <ProductImage
                    src={products[0]?.images?.[0]}
                    alt={products[0]?.name || "Handmade Crochet Bag"}
                    title={products[0]?.name}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#352D28]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#81766C]">
                <span>Crochet · Create · Love</span>
                <span>Small-batch pieces · Order via WhatsApp</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Categories */}
      <section
        id="categories"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-[#352D28]/10"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
              Collections
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#352D28] mt-1">
              Featured Categories
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-sm font-medium text-[#55443A] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>Browse all products</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {categoryCards.map((cat) => (
            <CategoryCard
              key={cat.title}
              title={cat.title}
              itemCount={cat.itemCount}
              imageSrc={cat.imageSrc}
              description={cat.description}
            />
          ))}
        </div>
      </section>

      {/* 3. Best Sellers */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-[#352D28]/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
              Customer Favorites
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#352D28] mt-1">
              Best Sellers
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-sm font-medium text-[#55443A] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>View full shop</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <ProductGrid products={bestSellers} />
      </section>

      {/* 4. Brand Story Section */}
      <section className="bg-[#F0EAE0]/70 border-y border-[#352D28]/10 my-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[4/4] max-w-md mx-auto rounded-2xl overflow-hidden bg-[#FAF8F4] border border-[#352D28]/10 shadow-sm">
                <ProductImage
                  src={products[2]?.images?.[0]}
                  alt="Handmade crochet craftsmanship"
                  title="Crafted by Hand"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
                Our Craftsmanship
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl text-[#352D28] mt-2 text-balance">
                Slow, intentional crochet made for everyday warmth.
              </h2>
              <p className="text-base text-[#81766C] leading-relaxed mt-4 max-w-2xl">
                At {storeConfig.brandName}, every bag, scarf, accessory, and muffler takes shape loop by loop. We focus on timeless textures, soft neutral and dusty rose palettes, and durable hand-finishing so each piece feels comforting from the first wear.
              </p>
              <div className="mt-7">
                <Link
                  to="/about"
                  className="min-h-[44px] px-6 py-3 rounded-lg bg-[#55443A] text-white text-sm font-medium hover:bg-[#43352D] transition-colors inline-flex items-center gap-2"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-2xl mb-10">
          <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
            The Boutique Difference
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#352D28] mt-1">
            Why Choose {storeConfig.brandName}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-xl bg-[#FAF8F4] border border-[#352D28]/10"
              >
                <div className="w-10 h-10 rounded-lg bg-[#F0EAE0] text-[#55443A] flex items-center justify-center mb-4">
                  <IconComponent className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-lg text-[#352D28]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#81766C] leading-relaxed mt-2">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Instagram Gallery */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-[#352D28]/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
              From Our Studio
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#352D28] mt-1">
              Stitched &amp; Shared on Instagram
            </h2>
          </div>
          <a
            href={storeConfig.socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[42px] px-4 py-2 rounded-lg border border-[#352D28]/15 bg-[#FAF8F4] text-sm font-medium text-[#352D28] hover:bg-[#F0EAE0] transition-colors inline-flex items-center gap-2 whitespace-nowrap self-start sm:self-auto"
          >
            <Instagram className="w-4 h-4 text-[#55443A]" aria-hidden="true" />
            <span>Follow {storeConfig.socialLinks.instagramHandle}</span>
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
          {galleryItems.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.id}`}
              className="group aspect-square rounded-xl overflow-hidden bg-[#F0EAE0] border border-[#352D28]/10 relative"
            >
              <ProductImage
                src={item.images?.[0]}
                alt={item.name}
                title={item.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* 7. Customer Reviews */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-[#352D28]/10">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
            Kind Words
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#352D28] mt-1">
            Customer Notes
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SAMPLE_REVIEWS.map((review) => (
            <blockquote
              key={review.name}
              className="p-6 rounded-xl bg-[#F0EAE0]/55 border border-[#352D28]/10 flex flex-col justify-between"
            >
              <p className="text-sm sm:text-[15px] text-[#352D28] leading-relaxed">
                &ldquo;{review.quote}&rdquo;
              </p>
              <footer className="mt-5 pt-4 border-t border-[#352D28]/10">
                <p className="font-serif text-base text-[#352D28]">
                  {review.name}
                </p>
                <p className="text-xs text-[#81766C] mt-0.5">
                  {review.item} · {review.location}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 8. Frontend-only Newsletter Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-4">
        <div className="rounded-2xl bg-[#F0EAE0] border border-[#352D28]/10 px-6 py-10 sm:px-12 sm:py-14 text-center">
          <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
            Seasonal Drops
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#352D28] mt-2 text-balance">
            Stay Close to New Handmade Releases
          </h2>
          <p className="text-sm text-[#81766C] mt-2 max-w-md mx-auto">
            Follow our latest crochet collections and seasonal launches. Connect with us directly on Instagram or WhatsApp for custom restock alerts.
          </p>

          {newsletterSubmitted ? (
            <div className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FAF8F4] border border-[#352D28]/15 text-sm text-[#352D28]">
              <Check className="w-4 h-4 text-[#55443A]" aria-hidden="true" />
              <span>
                Thank you! For instant updates on new drops, message us anytime on WhatsApp.
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="mt-6 max-w-md mx-auto flex flex-col sm:flex-row gap-2.5"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 min-h-[46px] px-4 rounded-lg bg-[#FAF8F4] border border-[#352D28]/15 text-sm text-[#352D28] placeholder:text-[#81766C]/70 focus:outline-2 focus:outline-[#55443A]"
              />
              <button
                type="submit"
                className="min-h-[46px] px-6 rounded-lg bg-[#55443A] text-white text-sm font-medium hover:bg-[#43352D] transition-colors whitespace-nowrap"
              >
                Notify Me
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
