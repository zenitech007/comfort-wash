import React from "react";
import Link from "next/link";
import WhatsAppButton from "./WhatsAppButton";
import { CONTACT_INFO } from "@/lib/whatsapp";

export default function FinalCtaBanner() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-gradient-to-br from-[#08752C] via-[#19A83F] to-[#08752C] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F5D619]">
          {CONTACT_INFO.slogan}
        </p>
        <h2
          id="final-cta-heading"
          className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          MAKE EVERY DAY A FRESHER DAY.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
          Discover Comfort Wash products and experience a better approach to
          everyday cleanliness.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <WhatsAppButton
            label="Order Today. Live Better!"
            variant="secondary"
            size="lg"
          />
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            Browse All 7 Products
          </Link>
        </div>
      </div>
    </section>
  );
}
