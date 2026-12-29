import type { Metadata } from "next";
import { BRAND_IMAGES } from "@/lib/assets";
import { CONTACT_INFO } from "@/lib/whatsapp";
import { Product } from "@/types/product";

export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "http://localhost:3000"
  );
}

export const DEFAULT_METADATA: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "COMFORT WASH — Clean Home. Healthy Family. Happier You.",
    template: "%s | COMFORT WASH",
  },
  description:
    "Discover Comfort Wash cleaning and personal-care essentials in Nigeria: Liquid Soap, Liquid Air Freshener, Bleach, Izal, Body Vaseline, Hair Shampoo, and Hair Conditioner. Order today via WhatsApp.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
  keywords: [
    "Comfort Wash",
    "cleaning products Nigeria",
    "liquid soap Nigeria",
    "liquid air freshener",
    "household bleach",
    "Izal cleaning liquid",
    "body vaseline",
    "hair shampoo",
    "hair conditioner",
    "personal care Nigeria",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: CONTACT_INFO.brandName,
    title: "COMFORT WASH — The Freshness Experience",
    description:
      "Quality cleaning and personal-care essentials for homes, offices, schools, and businesses across Nigeria.",
    images: [
      {
        url: BRAND_IMAGES.collectionHero,
        width: 1344,
        height: 756,
        alt: "Complete Comfort Wash product collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "COMFORT WASH — Clean Home. Healthy Family. Happier You.",
    description:
      "Explore Comfort Wash Liquid Soap, Air Freshener, Bleach, Izal, Body Vaseline, Hair Shampoo & Conditioner.",
    images: [BRAND_IMAGES.collectionHero],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: CONTACT_INFO.brandName,
    slogan: CONTACT_INFO.slogan,
    url: getSiteUrl(),
    logo: `${getSiteUrl()}${BRAND_IMAGES.collectionHero}`,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: CONTACT_INFO.whatsappInternational,
        contactType: "sales",
        areaServed: "NG",
        availableLanguage: "English",
      },
      {
        "@type": "ContactPoint",
        telephone: CONTACT_INFO.phoneInternational,
        contactType: "customer service",
        areaServed: "NG",
        availableLanguage: "English",
      },
    ],
  };
}

export function getProductJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${CONTACT_INFO.brandName} ${product.name}`,
    description: product.description,
    category: product.category,
    image: [
      `${getSiteUrl()}${product.images.studio}`,
      `${getSiteUrl()}${product.images.lifestyle}`,
    ],
    brand: {
      "@type": "Brand",
      name: CONTACT_INFO.brandName,
    },
    ...(typeof product.price === "number"
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: product.currency || "NGN",
            price: product.price,
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };
}
