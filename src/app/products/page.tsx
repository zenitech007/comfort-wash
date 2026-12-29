import type { Metadata } from "next";
import React from "react";
import ProductCollection from "@/components/ProductCollection";
import DeliverySection from "@/components/DeliverySection";
import FinalCtaBanner from "@/components/FinalCtaBanner";
import { BRAND_IMAGES } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse the full Comfort Wash range: Liquid Soap, Liquid Air Freshener, Bleach, Izal, Body Vaseline, Hair Shampoo, and Hair Conditioner.",
  openGraph: {
    title: "Comfort Wash Products — Everyday Cleaning & Personal Care",
    description:
      "Explore all seven Comfort Wash essentials and order directly via WhatsApp.",
    images: [{ url: BRAND_IMAGES.collectionHero }],
  },
};

export default function ProductsPage() {
  return (
    <div className="pt-18">
      <section className="bg-[#102B1A] py-16 text-white sm:py-20">
        <div className="cw-container">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B9E62B]">
            Comfort Wash Catalogue
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            CLEANING &amp; PERSONAL CARE{" "}
            <span className="text-[#F5D619]">ESSENTIALS.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Discover all seven Comfort Wash products crafted for homes, offices,
            schools, and retail businesses. Tap any product to view details or
            order directly on WhatsApp.
          </p>
        </div>
      </section>

      <ProductCollection />
      <DeliverySection />
      <FinalCtaBanner />
    </div>
  );
}
