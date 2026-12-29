"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollSequenceCanvas from "./ScrollSequenceCanvas";
import WhatsAppButton from "./WhatsAppButton";
import { SEQUENCE_ASSETS } from "@/lib/assets";

export default function FinalRevealChapter() {
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      ref={sectionRef}
      aria-label="Chapter 04: The Reveal"
      className="relative min-h-[90vh] bg-[#102B1A] text-white md:h-[210vh]"
    >
      <div className="sticky top-0 flex min-h-screen w-full items-center overflow-hidden">
        <div className="absolute inset-0">
          <ScrollSequenceCanvas
            sequence={SEQUENCE_ASSETS.finalReveal}
            triggerRef={sectionRef}
            start="top top"
            end="bottom bottom"
            overlayClassName="bg-gradient-to-r from-[#102B1A]/90 via-[#102B1A]/60 to-transparent"
          />
        </div>

        <div className="cw-container relative z-10 py-20 sm:py-24">
          <div className="max-w-xl rounded-3xl border border-white/15 bg-[#102B1A]/80 p-6 shadow-2xl backdrop-blur-md sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B9E62B]">
              Chapter 04 — The Reveal
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,4.2vw,3.25rem)] font-extrabold leading-[1.05] tracking-tight text-white">
              CLEAN HOME.{" "}
              <span className="text-[#F5D619]">HAPPY LIFE.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/85">
              From your home to your workplace, Comfort Wash makes everyday
              cleanliness more convenient.
            </p>

            <div className="mt-6 border-t border-white/15 pt-5">
              <p className="font-display text-lg font-extrabold tracking-wide text-[#B9E62B]">
                COMFORT WASH — ORDER TODAY. LIVE BETTER!
              </p>
              <p className="mt-1 text-sm text-white/75">
                Clean Home. Healthy Family. Happier You.
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                label="Order via WhatsApp"
                variant="secondary"
                size="lg"
              />
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <span>Explore All Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
