import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VIDEO_ASSETS } from "@/lib/assets";

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 bg-white py-20 text-[#102B1A] sm:py-28"
    >
      <div className="cw-container">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-video overflow-hidden rounded-3xl bg-[#102B1A] shadow-xl">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={VIDEO_ASSETS.homeExperience.poster}
                aria-label={VIDEO_ASSETS.homeExperience.alt}
                className="h-full w-full object-cover"
              >
                <source src={VIDEO_ASSETS.homeExperience.src} type="video/mp4" />
              </video>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#08752C]">
              About Comfort Wash
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#102B1A] sm:text-5xl"
            >
              A BETTER STANDARD OF{" "}
              <span className="text-[#08752C]">EVERYDAY CLEANLINESS.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#102B1A]/80">
              Comfort Wash is a Nigerian cleaning and personal-care brand
              committed to delivering dependable, fresh-scented essentials for
              everyday life. Our range spans household cleaning, home fragrance,
              disinfecting liquids, skin moisture care, and hair care.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#102B1A]/80">
              Whether you are caring for a family home, managing an office or
              school, or stocking retail shelves, our focus remains consistent:
              honest quality, approachable pricing, and responsive customer
              service.
            </p>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#08752C] px-6 py-3 text-sm font-semibold text-[#08752C] transition hover:bg-[#08752C] hover:text-white"
              >
                <span>Read Our Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
