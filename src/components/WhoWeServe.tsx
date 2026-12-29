import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LIFESTYLE_ASSETS } from "@/lib/assets";
import { getBulkOrderWhatsAppUrl, getWhatsAppUrl } from "@/lib/whatsapp";

const AUDIENCES = [
  {
    title: "Homes",
    description:
      "Everyday cleaning, laundry, air care, and gentle personal-care essentials for families.",
    image: LIFESTYLE_ASSETS.homes,
    ctaLabel: "Explore Home Essentials",
    href: "/products",
    external: false,
  },
  {
    title: "Offices",
    description:
      "Keep reception areas, workspaces, and washrooms crisp, clean, and welcoming.",
    image: LIFESTYLE_ASSETS.offices,
    ctaLabel: "Enquire for Offices",
    href: getWhatsAppUrl(
      "Hello Comfort Wash, I would like to enquire about products for our office."
    ),
    external: true,
  },
  {
    title: "Schools",
    description:
      "Reliable liquid soap, Izal, and bleach for classrooms, hostels, and shared facilities.",
    image: LIFESTYLE_ASSETS.schools,
    ctaLabel: "Enquire for Schools",
    href: getWhatsAppUrl(
      "Hello Comfort Wash, I would like to enquire about supplies for a school."
    ),
    external: true,
  },
  {
    title: "Businesses & Retailers",
    description:
      "Wholesale and bulk supply options for supermarkets, salons, hotels, and resellers.",
    image: LIFESTYLE_ASSETS.businesses,
    ctaLabel: "Request Bulk Pricing",
    href: getBulkOrderWhatsAppUrl(),
    external: true,
  },
];

export default function WhoWeServe() {
  return (
    <section
      aria-labelledby="serve-heading"
      className="bg-[#102B1A] py-20 text-white sm:py-28"
    >
      <div className="cw-container">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B9E62B]">
            Who We Serve
          </p>
          <h2
            id="serve-heading"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            FRESHNESS FOR{" "}
            <span className="text-[#F5D619]">EVERY SPACE.</span>
          </h2>
          <p className="mt-3 text-base text-white/80 sm:text-lg">
            From family living rooms to busy offices, schools, and retail
            counters.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((item) => (
            <article
              key={item.title}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition hover:border-[#B9E62B]/40"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 pt-4">
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B9E62B] transition hover:text-[#F5D619]"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B9E62B] transition hover:text-[#F5D619]"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
