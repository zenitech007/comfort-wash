import React from "react";
import HeroChapter from "@/components/HeroChapter";
import FormulaChapter from "@/components/FormulaChapter";
import CollectionChapter from "@/components/CollectionChapter";
import FinalRevealChapter from "@/components/FinalRevealChapter";
import ProductCollection from "@/components/ProductCollection";
import WhyComfortWash from "@/components/WhyComfortWash";
import WhoWeServe from "@/components/WhoWeServe";
import DeliverySection from "@/components/DeliverySection";
import AboutSection from "@/components/AboutSection";
import FinalCtaBanner from "@/components/FinalCtaBanner";

export default function HomePage() {
  return (
    <>
      <HeroChapter />
      <FormulaChapter />
      <CollectionChapter />
      <FinalRevealChapter />

      {/* Functional Commercial Sections */}
      <ProductCollection />
      <WhyComfortWash />
      <WhoWeServe />
      <DeliverySection />
      <AboutSection />
      <FinalCtaBanner />
    </>
  );
}
