import { Product, ProductCategory } from "@/types/product";
import { PRODUCT_ASSETS } from "@/lib/assets";

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Household Cleaning",
  "Home Fragrance",
  "Disinfecting and Cleaning",
  "Personal Care",
  "Hair Care",
];

/**
 * Official 7 Comfort Wash products.
 * Prices and unverified size variants are intentionally omitted ("Request Price")
 * until confirmed by the company.
 */
export const PRODUCTS: Product[] = [
  {
    id: "cw-liquid-soap",
    name: "Liquid Soap",
    slug: "liquid-soap",
    category: "Household Cleaning",
    shortDescription:
      "Rich-lathering everyday liquid soap for dishes, hands, and household surfaces.",
    description:
      "Comfort Wash Liquid Soap is formulated for everyday household and commercial cleaning. It lifts everyday grease and dirt with a rich, refreshing lather while leaving a clean, pleasant scent.",
    images: {
      studio: PRODUCT_ASSETS["liquid-soap"].studio,
      lifestyle: PRODUCT_ASSETS["liquid-soap"].lifestyle,
      alt: "Comfort Wash Liquid Soap 500 ml pump bottle",
    },
    availableSizes: ["500 ml (shown)", "Additional sizes — Confirm via WhatsApp"],
    usageInstructions:
      "Apply a small amount onto a damp sponge or wet hands, work into a rich lather, wash thoroughly, and rinse with clean water.",
    highlights: [
      "Rich foaming action",
      "Fresh, clean fragrance",
      "Suitable for homes, offices, and institutions",
    ],
  },
  {
    id: "cw-liquid-air-freshener",
    name: "Liquid Air Freshener",
    slug: "liquid-air-freshener",
    category: "Home Fragrance",
    shortDescription:
      "Long-lasting liquid spray designed to refresh living rooms, offices, and cars.",
    description:
      "Comfort Wash Liquid Air Freshener brings a crisp, uplifting botanical freshness to indoor spaces. Ideal for living rooms, bedrooms, offices, classrooms, and hospitality spaces.",
    images: {
      studio: PRODUCT_ASSETS["liquid-air-freshener"].studio,
      lifestyle: PRODUCT_ASSETS["liquid-air-freshener"].lifestyle,
      alt: "Comfort Wash Liquid Air Freshener trigger spray bottle",
    },
    availableSizes: ["Available sizes — Confirm via WhatsApp"],
    usageInstructions:
      "Hold upright and mist lightly into the centre of the room or toward soft furnishings as needed to refresh the space.",
    highlights: [
      "Fine mist trigger spray",
      "Long-lasting fresh aroma",
      "Ideal for homes, offices, and reception areas",
    ],
  },
  {
    id: "cw-bleach",
    name: "Bleach",
    slug: "bleach",
    category: "Household Cleaning",
    shortDescription:
      "Reliable household bleach for brightening whites and deep-cleaning tiled surfaces.",
    description:
      "Comfort Wash Bleach is an everyday laundry and surface-cleaning essential crafted to help keep white fabrics bright and tiled kitchens, bathrooms, and floors spotless.",
    images: {
      studio: PRODUCT_ASSETS.bleach.studio,
      lifestyle: PRODUCT_ASSETS.bleach.lifestyle,
      alt: "Comfort Wash Bleach 1 Litre white container",
    },
    availableSizes: ["1 Litre (shown)", "Additional sizes — Confirm via WhatsApp"],
    usageInstructions:
      "Dilute with water according to your laundry or surface-cleaning task. Avoid direct contact with coloured fabrics and store upright in a cool place.",
    highlights: [
      "Brightens white laundry",
      "Cleans tiled floors, sinks, and bathrooms",
      "Sturdy easy-grip handle container",
    ],
  },
  {
    id: "cw-izal",
    name: "Izal",
    slug: "izal",
    category: "Disinfecting and Cleaning",
    shortDescription:
      "Concentrated household cleaning liquid for floors, drains, and heavy-duty spaces.",
    description:
      "Comfort Wash Izal is a dependable household cleaning liquid made for thorough routine cleaning across bathrooms, drains, corridors, compounds, and high-traffic commercial floors.",
    images: {
      studio: PRODUCT_ASSETS.izal.studio,
      lifestyle: PRODUCT_ASSETS.izal.lifestyle,
      alt: "Comfort Wash Izal Household Cleaning Liquid bottle",
    },
    availableSizes: ["Available sizes — Confirm via WhatsApp"],
    usageInstructions:
      "Dilute in clean water before mopping floors or rinsing drains and outdoor surfaces. Keep out of reach of children.",
    highlights: [
      "Concentrated household cleaning liquid",
      "Suited for bathrooms, drains, and floors",
      "Built for homes, schools, and businesses",
    ],
  },
  {
    id: "cw-body-vaseline",
    name: "Body Vaseline",
    slug: "body-vaseline",
    category: "Personal Care",
    shortDescription:
      "Deep-nourishing moisturizing jelly to lock in hydration and protect dry skin.",
    description:
      "Comfort Wash Body Vaseline is a smooth, comforting moisturizing jelly designed for daily family skincare—helping seal in moisture and keep skin soft through every season.",
    images: {
      studio: PRODUCT_ASSETS["body-vaseline"].studio,
      lifestyle: PRODUCT_ASSETS["body-vaseline"].lifestyle,
      alt: "Comfort Wash Body Vaseline moisturizing jelly jar",
    },
    availableSizes: ["Available sizes — Confirm via WhatsApp"],
    usageInstructions:
      "Scoop a small amount and massage gently onto clean, dry skin—especially elbows, knees, hands, and feet—after bathing.",
    highlights: [
      "Smooth, non-gritty moisturizing jelly",
      "Deep nourishing everyday care",
      "Gentle for the whole family",
    ],
  },
  {
    id: "cw-hair-shampoo",
    name: "Hair Shampoo",
    slug: "hair-shampoo",
    category: "Hair Care",
    shortDescription:
      "Botanical-infused cleansing shampoo that leaves hair fresh, soft, and manageable.",
    description:
      "Comfort Wash Hair Shampoo gently cleanses the scalp and hair strands while leaving a clean, refreshing feel. Designed for regular personal and salon hair-care routines.",
    images: {
      studio: PRODUCT_ASSETS["hair-shampoo"].studio,
      lifestyle: PRODUCT_ASSETS["hair-shampoo"].lifestyle,
      alt: "Comfort Wash Hair Shampoo 400 ml green bottle",
    },
    availableSizes: ["400 ml (shown)", "Additional sizes — Confirm via WhatsApp"],
    usageInstructions:
      "Apply to wet hair, massage gently into scalp and lengths to create a rich lather, then rinse thoroughly with water.",
    highlights: [
      "Gentle, refreshing cleanse",
      "Rich lather for easy detangling",
      "Pairs with Comfort Wash Hair Conditioner",
    ],
  },
  {
    id: "cw-hair-conditioner",
    name: "Hair Conditioner",
    slug: "hair-conditioner",
    category: "Hair Care",
    shortDescription:
      "Creamy nourishing conditioner formulated to soften, smooth, and hydrate hair.",
    description:
      "Comfort Wash Hair Conditioner complements our Hair Shampoo with a rich, creamy formula that helps soften strands, ease combing, and leave hair feeling smooth and cared for.",
    images: {
      studio: PRODUCT_ASSETS["hair-conditioner"].studio,
      lifestyle: PRODUCT_ASSETS["hair-conditioner"].lifestyle,
      alt: "Comfort Wash Hair Conditioner 400 ml bottle",
    },
    availableSizes: ["400 ml (shown)", "Additional sizes — Confirm via WhatsApp"],
    usageInstructions:
      "After shampooing, apply evenly from mid-lengths to ends, leave on for 2–3 minutes, then rinse thoroughly.",
    highlights: [
      "Rich, creamy nourishing formula",
      "Helps soften and smooth hair",
      "Ideal for home and salon routines",
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  );
  const others = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
