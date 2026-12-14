/**
 * ============================================================================
 * JAHAN'S CROCHET — PRODUCT CATALOG MANAGEMENT FILE
 * ============================================================================
 *
 * HOW TO MANAGE YOUR PRODUCTS IN VS CODE:
 *
 * 1. ADD A NEW PRODUCT:
 *    Copy one of the objects inside the `products` array below, paste it at
 *    the top or bottom of the array, give it a unique `id` number, and update
 *    the fields (`name`, `category`, `price`, `description`, `images`, etc.).
 *
 * 2. EDIT A PRODUCT:
 *    Change any text, price, color list, or category directly in that object.
 *
 * 3. DELETE A PRODUCT:
 *    Remove the entire `{ ... },` block for that product from the array.
 *
 * 4. UPDATE STOCK / MARK AS SOLD OUT:
 *    Change `stock` to the available quantity (e.g., `stock: 4`).
 *    Set `stock: 0` to automatically show a "SOLD OUT" badge and disable
 *    ordering while keeping the product visible in your shop.
 *
 * 5. FEATURE ON HOMEPAGE (BEST SELLERS):
 *    Set `featured: true` to display the item in the Homepage Best Sellers
 *    section, or `featured: false` to keep it only in the Shop.
 *
 * 6. REPLACE SAMPLE PRODUCT IMAGES WITH YOUR OWN PHOTOGRAPHS:
 *    - Save your product photos in: `public/images/products/`
 *      (for example: `public/images/products/rose-tote-1.jpg`)
 *    - Update the `images` array below to match your filenames:
 *      images: [
 *        "/images/products/rose-tote-1.jpg",
 *        "/images/products/rose-tote-2.jpg"
 *      ]
 *    - Recommended photo style: natural daylight, clean neutral background,
 *      consistent square or 4:5 portrait framing.
 */

export const products = [
  {
    id: 1,
    name: "Ivory Daisy Crochet Tote Bag",
    category: "Crochet Bags",
    price: 950,
    description:
      "Hand-crocheted cotton tote bag adorned with subtle daisy motif squares and reinforced braided shoulder straps. Spacious enough for daily essentials, notebooks, and a light scarf.",
    images: [
      "/images/products/bag-daisy-2.jpeg",
      "/images/products/bag-daisy-1.jpeg",
      "/images/products/bag-daisy-3.jpeg",
    ],
    colors: ["Warm Cream", "Soft Beige"],
    stock: 5,
    featured: true,
    createdAt: "2026-12-08",
  },
  {
    id: 2,
    name: "Dusty Rose Crossbody Pouch",
    category: "Crochet Bags",
    price: 780,
    description:
      "A compact, structured crochet crossbody pouch crafted in dusty rose yarn with a textured puff-stitch flap and knotted strap for effortless everyday styling.",
    images: [
      "/images/products/bag-rose-1.jpeg",
      "/images/products/bag-rose-2.svg",
    ],
    colors: ["Dusty Rose", "Oatmeal"],
    stock: 4,
    featured: true,
    createdAt: "2026-12-06",
  },
  {
    id: 3,
    name: "Heirloom Lace Edge Crochet Scarf",
    category: "Scarves",
    price: 1150,
    description:
      "Lightweight yet cozy long scarf finished with delicate scalloped edges. Spun from soft combed cotton-blend yarn that drapes gently across the shoulders.",
    images: [
      "/images/products/scarf-lace-1.jpeg",
      "/images/products/scarf-lace-2.svg",
      "/images/products/scarf-lace-3.svg",
    ],
    colors: ["Almond Cream", "Espresso Brown", "Dusty Rose"],
    stock: 3,
    featured: true,
    createdAt: "2026-12-05",
  },
  {
    id: 4,
    name: "Blossom Crochet Hair Scrunchie Set",
    category: "Girls' Accessories",
    price: 380,
    description:
      "A charming pair of hand-ruffled crochet hair scrunchies designed to hold hair gently without creasing. Finished in soft pastel and neutral yarn shades.",
    images: [
      "/images/products/acc-scrunchie-2.jpeg",
      "/images/products/acc-scrunchie-1.jpeg",
    ],
    colors: ["Dusty Rose & Cream", "Mocha & Beige"],
    stock: 9,
    featured: true,
    createdAt: "2026-12-09",
  },
  {
    id: 5,
    name: "Ribbed Espresso Winter Muffler",
    category: "Mufflers",
    price: 1050,
    description:
      "Deep brown textured ribbed muffler crafted for cool evenings and winter mornings. Soft, breathable, and hand-finished with neat tassel ends.",
    images: [
      "/images/products/muffler-espresso-1.jpeg",
      "/images/products/muffler-espresso-2.svg",
    ],
    colors: ["Espresso Brown", "Warm Taupe"],
    stock: 6,
    featured: true,
    createdAt: "2026-12-07",
  },
  {
    id: 6,
    name: "Pearl Center Crochet Hair Bow Clip",
    category: "Girls' Accessories",
    price: 320,
    description:
      "Delicate hand-knotted crochet bow mounted on a smooth alligator hair clip with a faux pearl center. Ideal for everyday outfits or gifting.",
    images: [
      "/images/products/acc-bow-1.svg",
      "/images/products/acc-bow-2.svg",
    ],
    colors: ["Blush Pink", "Ivory"],
    stock: 8,
    featured: false,
    createdAt: "2026-12-04",
  },
  {
    id: 7,
    name: "Woven Market Mesh Tote",
    category: "Crochet Bags",
    price: 690,
    description:
      "Breathable open-weave crochet market bag crafted from sturdy 100% cotton cord. Folds flat when empty and expands naturally to carry books or fresh produce.",
    images: [
      "/images/products/bag-mesh-1.svg",
      "/images/products/bag-mesh-2.svg",
    ],
    colors: ["Natural Ecru", "Sand"],
    stock: 0, // Example of an out-of-stock item displaying "SOLD OUT"
    featured: false,
    createdAt: "2026-11-28",
  },
  {
    id: 8,
    name: "Oatmeal Bobble Stitch Muffler",
    category: "Mufflers",
    price: 1200,
    description:
      "Plush oatmeal-toned muffler featuring alternating bobble and half-double crochet rows for tactile warmth and artisanal character.",
    images: [
      "/images/products/muffler-oatmeal-1.jpeg",
      "/images/products/muffler-oatmeal-2.svg",
    ],
    colors: ["Oatmeal Cream", "Muted Cocoa"],
    stock: 4,
    featured: true,
    createdAt: "2026-12-10",
  },
  {
    id: 9,
    name: "Meadow Floral Headband",
    category: "Girls' Accessories",
    price: 450,
    description:
      "Soft tie-back crochet headband embellished with miniature hand-stitched blossoms and sage leaves for a gentle botanical accent.",
    images: [
      "/images/products/acc-headband-1.svg",
      "/images/products/acc-headband-2.svg",
    ],
    colors: ["Cream & Dusty Rose"],
    stock: 7,
    featured: false,
    createdAt: "2026-12-03",
  },
  {
    id: 10,
    name: "Warm Sand Shawl Scarf",
    category: "Scarves",
    price: 1350,
    description:
      "Generously proportioned crochet shawl scarf in warm sand yarn. Designed to style effortlessly as a neck wrap or light evening shawl.",
    images: [
      "/images/products/scarf-sand-1.jpeg",
      "/images/products/scarf-sand-2.svg",
    ],
    colors: ["Warm Sand", "Caramel"],
    stock: 2,
    featured: false,
    createdAt: "2026-12-02",
  },
];

/**
 * Dynamically extracts unique categories from the products list.
 */
export function getCategories() {
  const seen = new Set();
  const categories = [];
  for (const item of products) {
    if (item.category && !seen.has(item.category)) {
      seen.add(item.category);
      categories.push(item.category);
    }
  }
  return categories;
}

/**
 * Helper to look up a single product by its numeric or string ID.
 */
export function getProductById(id) {
  return products.find((p) => String(p.id) === String(id)) || null;
}
