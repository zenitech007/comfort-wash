"use client";

import React, { useRef } from "react";
import Link from "next/link";
import ScrollSequenceCanvas from "./ScrollSequenceCanvas";
import { SEQUENCE_ASSETS } from "@/lib/assets";
import { PRODUCTS } from "@/data/products";

export default function CollectionChapter() {
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      ref={sectionRef}
      aria-label="Chapter 03: The Collection"
      className="relative min-h-[85vh] bg-[#F7F9EE] text-[#102B1A] md:h-[190vh]"
    >
      <div className="sticky top-0 flex min-h-screen w-full items-end overflow-hidden pb-12 pt-24 sm:pb-16">
        <div className="absolute inset-0">
          <ScrollSequenceCanvas
            sequence={SEQUENCE_ASSETS.productReveal}
            triggerRef={sectionRef}
            start="top top"
            end="bottom bottom"
            overlayClassName="bg-gradient-to-t from-[#F7F9EE] via-[#F7F9EE]/35 to-[#F7F9EE]/75"
          />
        </div>

        <div className="cw-container relative z-10">
          <div className="max-w-2xl rounded-3xl border border-[#102B1A]/10 bg-[#F7F9EE]/90 p-6 shadow-xl backdrop-blur-md sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#08752C]">
              Chapter 03 — The Collection
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,4vw,3rem)] font-extrabold leading-tight tracking-tight text-[#102B1A]">
              ONE BRAND.{" "}
              <span className="text-[#08752C]">EVERYDAY ESSENTIALS.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#102B1A]/80">
              Everything you need to keep your spaces clean and your everyday
              routine fresh.
            </p>

            {/* Quick links to all 7 products */}
            <div className="mt-6 flex flex-wrap gap-2">
              {PRODUCTS.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="rounded-full border border-[#08752C]/25 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#102B1A] transition hover:border-[#08752C] hover:bg-[#08752C] hover:text-white"
                >
                  {product.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
