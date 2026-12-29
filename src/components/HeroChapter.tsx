"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import ScrollSequenceCanvas from "./ScrollSequenceCanvas";
import { SEQUENCE_ASSETS } from "@/lib/assets";

gsap.registerPlugin(ScrollTrigger, CustomEase);

export default function HeroChapter() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const copy = copyRef.current;
    if (!section || !copy) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ease = CustomEase.create(
      "comfort-wash-hero-ease",
      "M0,0 C0.22,1 0.36,1 1,1"
    );
    const label = copy.querySelector(".cw-kicker");
    const headlineLines = copy.querySelectorAll<HTMLElement>(".cw-headline-line-inner");
    const paragraph = copy.querySelector(".cw-hero-lede");
    const actions = copy.querySelector(".cw-hero-actions");
    const note = copy.querySelector(".cw-hero-note");
    const entrance = gsap.timeline({ defaults: { duration: 0.8, ease } });

    if (label) entrance.fromTo(label, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0 });
    headlineLines.forEach((line) => {
      entrance.fromTo(line, { autoAlpha: 0, yPercent: 110 }, { autoAlpha: 1, yPercent: 0 }, ">-=0.68");
    });
    [paragraph, actions, note].forEach((item) => {
      if (item) entrance.fromTo(item, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0 }, ">-=0.68");
    });

    const scrollFade = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (trigger) => {
        const progress = gsap.utils.clamp(0, 1, (trigger.progress - 0.7) / 0.3);
        gsap.set(copy, { y: -40 * progress, opacity: 1 - progress });
      },
    });

    return () => {
      entrance.kill();
      scrollFade.kill();
      gsap.set(copy, { clearProps: "opacity,transform,visibility" });
    };
  }, []);

  return (
    <section ref={sectionRef} aria-label="Comfort Wash collection" className="cw-editorial-hero cw-sequence-section">
      <div className="cw-sequence-stage">
        <div className="cw-sequence-background">
          <ScrollSequenceCanvas sequence={SEQUENCE_ASSETS.heroIntro} triggerRef={sectionRef} className="cw-sequence-canvas" priorityFirstFrame objectFit="cover" />
          <div className="cw-cream-fade" aria-hidden="true" />
        </div>
        <div className="cw-container cw-hero-grid">
          <div ref={copyRef} className="cw-hero-copy">
            <p className="cw-kicker">THE COMFORT WASH COLLECTION</p>
            <h1 className="cw-hero-heading"><span className="cw-headline-line"><span className="cw-headline-line-inner">EVERYDAY</span></span><span className="cw-headline-line"><span className="cw-headline-line-inner">FRESHNESS,</span></span><span className="cw-headline-line cw-hero-green"><span className="cw-headline-line-inner">BEAUTIFULLY</span></span><span className="cw-headline-line cw-hero-green"><span className="cw-headline-line-inner">MADE.</span></span></h1>
            <p className="cw-hero-lede">Thoughtful cleaning and personal-care essentials for the spaces and rituals that make life feel good.</p>
            <div className="cw-hero-actions">
              <Link href="#catalogue" className="cw-button">Explore products <ArrowUpRight size={16} /></Link>
              <Link href="/#about" className="cw-text-link">Our story <span>↗</span></Link>
            </div>
            <div className="cw-hero-note"><span className="cw-note-dot" /> Made for homes, offices, schools and businesses</div>
          </div>
        </div>
        <div className="cw-hero-bottom cw-container"><span>01 — Freshness for every day</span><span>Scroll to discover <span className="cw-arrow">↓</span></span></div>
      </div>
    </section>
  );
}
