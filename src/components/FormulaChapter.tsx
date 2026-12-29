"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollSequenceCanvas from "./ScrollSequenceCanvas";
import { SEQUENCE_ASSETS } from "@/lib/assets";

gsap.registerPlugin(ScrollTrigger);

const FORMULA_PILLARS = [
  "POWERFUL CLEANING.",
  "REFRESHING FRAGRANCE.",
  "EVERYDAY QUALITY.",
];

export default function FormulaChapter() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".formula-pillar", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.18,
        ease: "power2.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, contentRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Chapter 02: The Formula"
      className="relative min-h-[85vh] bg-[#08752C] text-white md:h-[210vh]"
    >
      <div className="sticky top-0 flex min-h-screen w-full items-center overflow-hidden">
        <div className="absolute inset-0">
          <ScrollSequenceCanvas
            sequence={SEQUENCE_ASSETS.liquidTransformation}
            triggerRef={sectionRef}
            start="top top"
            end="bottom bottom"
            overlayClassName="bg-gradient-to-t from-[#102B1A]/85 via-[#102B1A]/45 to-[#102B1A]/70"
          />
        </div>

        <div
          ref={contentRef}
          className="cw-container relative z-10 py-20 sm:py-24"
        >
          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B9E62B]">
                Chapter 02 — The Formula
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.75rem)] font-extrabold leading-[1.05] tracking-tight text-white">
                FRESHNESS IN{" "}
                <span className="text-[#F5D619]">EVERY DROP.</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                Powerful cleaning. Refreshing fragrances. Everyday quality you
                can trust.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-5">
              {FORMULA_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar}
                  className="formula-pillar rounded-2xl border border-white/15 bg-[#102B1A]/70 px-6 py-4 backdrop-blur-md"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9E62B]">
                    0{idx + 1}
                  </span>
                  <p className="mt-1 font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                    {pillar}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
