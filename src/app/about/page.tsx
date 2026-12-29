import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BRAND_IMAGES } from "@/lib/assets";
import { CONTACT_INFO } from "@/lib/whatsapp";
import WhatsAppButton from "@/components/WhatsAppButton";
import WhyComfortWash from "@/components/WhyComfortWash";
import WhoWeServe from "@/components/WhoWeServe";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Comfort Wash — a Nigerian cleaning and personal-care brand dedicated to Clean Home. Healthy Family. Happier You.",
  openGraph: {
    title: "About Comfort Wash",
    description:
      "A better standard of everyday cleanliness for Nigerian homes, schools, offices, and businesses.",
    images: [{ url: BRAND_IMAGES.collectionHero }],
  },
};

export default function AboutPage() {
  return (
    <div className="pt-18">
      <section className="bg-[#102B1A] py-20 text-white sm:py-24">
        <div className="cw-container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B9E62B]">
                About Comfort Wash
              </p>
              <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                CLEAN HOME. HEALTHY FAMILY.{" "}
                <span className="text-[#F5D619]">HAPPIER YOU.</span>
              </h1>
              <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
                Comfort Wash is a Nigerian cleaning and personal-care company
                built around one clear purpose: delivering dependable,
                fresh-scented everyday essentials that families and businesses
                can trust.
              </p>
              <p className="mt-4 text-base leading-relaxed text-white/80">
                Our seven-product lineup—Liquid Soap, Liquid Air Freshener,
                Bleach, Izal, Body Vaseline, Hair Shampoo, and Hair
                Conditioner—brings together household cleanliness and daily
                personal care under one recognizable brand.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <WhatsAppButton
                  label="Chat With Our Team"
                  variant="secondary"
                  size="lg"
                />
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Our Products
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-video overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                <Image
                  src={BRAND_IMAGES.collectionHero}
                  alt="Complete Comfort Wash seven-product range"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyComfortWash />
      <WhoWeServe />

      <section className="bg-[#F7F9EE] py-16 text-center text-[#102B1A]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
            {CONTACT_INFO.campaignMessage}
          </h2>
          <p className="mt-3 text-base text-[#102B1A]/75">
            Ready to stock your home, office, school, or store? Reach out
            directly on WhatsApp ({CONTACT_INFO.whatsappDisplay}) or call{" "}
            <a
              href={CONTACT_INFO.phoneHref}
              className="font-semibold text-[#08752C] underline"
            >
              {CONTACT_INFO.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
