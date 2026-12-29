import React from "react";
import Image from "next/image";
import { Sparkles, ShieldCheck, Wind, Home, Truck } from "lucide-react";
import { BRAND_IMAGES } from "@/lib/assets";

const SELLING_POINTS = [
  {
    icon: ShieldCheck,
    title: "Affordable Premium Quality",
    description:
      "Thoughtfully formulated essentials priced for everyday Nigerian households and businesses without compromising on quality.",
  },
  {
    icon: Sparkles,
    title: "Strong Cleaning Power",
    description:
      "Dependable everyday performance for dishes, laundry, tiled floors, bathrooms, and high-traffic commercial spaces.",
  },
  {
    icon: Wind,
    title: "Long-Lasting Fresh Fragrance",
    description:
      "Crisp, refreshing scents that leave rooms, fabrics, and personal routines feeling clean and uplifting.",
  },
  {
    icon: Home,
    title: "Household & Business Ready",
    description:
      "A complete seven-product range covering home cleaning, disinfecting, home fragrance, and personal hair and body care.",
  },
  {
    icon: Truck,
    title: "Convenient Ordering & Delivery",
    description:
      "Direct WhatsApp and telephone ordering so you can confirm prices, pack sizes, and delivery arrangements with ease.",
  },
];

export default function WhyComfortWash() {
  return (
    <section
      aria-labelledby="why-heading"
      className="bg-white py-20 text-[#102B1A] sm:py-28"
    >
      <div className="cw-container">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#08752C]">
              Why Comfort Wash
            </p>
            <h2
              id="why-heading"
              className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#102B1A] sm:text-5xl"
            >
              QUALITY YOU CAN FEEL.{" "}
              <span className="text-[#08752C]">VALUE YOU CAN TRUST.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#102B1A]/75">
              Every Comfort Wash product is created around a simple promise:
              making everyday cleanliness reliable, refreshing, and accessible.
            </p>

            <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src={BRAND_IMAGES.liquidFoamStream}
                alt="Fresh green Comfort Wash liquid transforming into rich white foam"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {SELLING_POINTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[#102B1A]/10 bg-[#F7F9EE] p-6 transition hover:border-[#19A83F]/40 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#08752C] text-[#F5D619]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#102B1A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#102B1A]/75">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
