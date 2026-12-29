/**
 * Centralized Asset Manifest for Comfort Wash.
 * All images, videos, and scroll-driven WebP sequences are referenced here
 * so assets can be swapped without modifying page or section components.
 */

export interface SequenceAsset {
  id: string;
  basePath: string;
  frameCount: number;
  extension: "webp" | "jpg";
  poster: string;
  mobileFallback: string;
  width: number;
  height: number;
  alt: string;
}

export const SEQUENCE_ASSETS = {
  heroIntro: {
    id: "hero-intro",
    basePath: "/sequences/hero-intro/ezgif-frame",
    frameCount: 144,
    extension: "jpg",
    poster: "/sequences/hero-intro/ezgif-frame-001.jpg",
    mobileFallback: "/sequences/hero-intro/ezgif-frame-001.jpg",
    width: 1920,
    height: 1080,
    alt: "Comfort Wash Liquid Soap bottle surrounded by flowing green liquid and sparkling bubbles",
  },
  liquidTransformation: {
    id: "liquid-transformation",
    basePath: "/sequences/liquid-transformation",
    frameCount: 120,
    extension: "webp",
    poster: "/images/branding/liquid-foam-stream.jpg",
    mobileFallback: "/images/branding/liquid-foam-stream.jpg",
    width: 1920,
    height: 1080,
    alt: "Fresh green liquid stream transforming into rich white foam and sparkling bubbles",
  },
  productReveal: {
    id: "product-reveal",
    basePath: "/sequences/product-reveal",
    frameCount: 120,
    extension: "webp",
    poster: "/images/branding/collection-hero.jpg",
    mobileFallback: "/images/branding/collection-hero.jpg",
    width: 1920,
    height: 1080,
    alt: "Comfort Wash product collection emerging through fresh water splashes",
  },
  finalReveal: {
    id: "final-reveal",
    basePath: "/sequences/final-reveal",
    frameCount: 168,
    extension: "webp",
    poster: "/images/branding/collection-hero.jpg",
    mobileFallback: "/images/branding/collection-hero.jpg",
    width: 1920,
    height: 1080,
    alt: "Complete Comfort Wash seven-product collection on stone plinths",
  },
} satisfies Record<string, SequenceAsset>;

export const BRAND_IMAGES = {
  collectionHero: "/images/branding/collection-hero.jpg",
  liquidFoamStream: "/images/branding/liquid-foam-stream.jpg",
} as const;

export const VIDEO_ASSETS = {
  homeExperience: {
    src: "/videos/home-experience.mp4",
    poster: "/images/lifestyle/home-living-room.jpg",
    alt: "Bright modern living room with fresh breeze and lush greenery outside",
  },
} as const;

export const LIFESTYLE_ASSETS = {
  homes: {
    src: "/images/lifestyle/home-living-room.jpg",
    alt: "Sunlit modern family living room kept fresh with Comfort Wash",
  },
  offices: {
    src: "/images/lifestyle/office-workspace.jpg",
    alt: "Clean, bright modern office workspace",
  },
  schools: {
    src: "/images/lifestyle/school-classroom.jpg",
    alt: "Clean and organized school classroom interior",
  },
  // No dedicated retail/storefront photo supplied; uses verified full commercial lineup.
  businesses: {
    src: "/images/branding/collection-hero.jpg",
    alt: "Complete Comfort Wash commercial and retail product range",
  },
} as const;

export const PRODUCT_ASSETS = {
  "liquid-soap": {
    studio: "/images/products/liquid-soap-studio.jpg",
    lifestyle: "/images/products/liquid-soap-lifestyle.jpg",
  },
  "liquid-air-freshener": {
    studio: "/images/products/liquid-air-freshener-studio.jpg",
    lifestyle: "/images/products/liquid-air-freshener-lifestyle.jpg",
  },
  bleach: {
    studio: "/images/products/bleach-studio.jpg",
    lifestyle: "/images/products/bleach-lifestyle.jpg",
  },
  izal: {
    studio: "/images/products/izal-studio.jpg",
    lifestyle: "/images/products/izal-lifestyle.jpg",
  },
  "body-vaseline": {
    studio: "/images/products/body-vaseline-studio.jpg",
    lifestyle: "/images/products/body-vaseline-lifestyle.jpg",
  },
  "hair-shampoo": {
    studio: "/images/products/hair-shampoo-studio.jpg",
    lifestyle: "/images/products/hair-shampoo-lifestyle.jpg",
  },
  "hair-conditioner": {
    studio: "/images/products/hair-conditioner-studio.jpg",
    lifestyle: "/images/products/hair-conditioner-lifestyle.jpg",
  },
} as const;

export function getSequenceFramePath(
  sequence: SequenceAsset,
  frameIndex: number
): string {
  const clamped = Math.max(1, Math.min(sequence.frameCount, frameIndex));
  const padded = String(clamped).padStart(4, "0");
  if (sequence.id === "hero-intro") {
    return `${sequence.basePath}-${String(clamped).padStart(3, "0")}.${sequence.extension}`;
  }
  return `${sequence.basePath}/frame_${padded}.${sequence.extension}`;
}
