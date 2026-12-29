"use client";

import React, { useState } from "react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import { ProductCategory } from "@/types/product";
import ProductCard from "./ProductCard";

export default function ProductCollection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProductCategory
  >("All");

  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="catalogue"
      aria-labelledby="catalogue-heading"
      className="bg-[#F7F9EE] py-20 text-[#102B1A] sm:py-28"
    >
      <div className="cw-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#08752C]">
              Complete Range
            </p>
            <h2
              id="catalogue-heading"
              className="mt-3 font-display text-[clamp(1.85rem,4vw,3.25rem)] font-extrabold tracking-tight text-[#102B1A]"
            >
              EXPLORE OUR PRODUCTS.
            </h2>
            <p className="mt-3 text-base text-[#102B1A]/75 sm:text-lg">
              Everyday essentials for cleaner spaces and personal care.
            </p>
          </div>
          <p className="text-sm font-medium text-[#08752C]">
            Showing {filteredProducts.length} of {PRODUCTS.length} essentials
          </p>
        </div>

        {/* Category Filter */}
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {(["All", ...PRODUCT_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "bg-[#08752C] text-white shadow-sm"
                    : "border border-[#102B1A]/15 bg-white text-[#102B1A]/80 hover:border-[#08752C] hover:text-[#08752C]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid grid-cols-1 gap-[clamp(1.25rem,2.5vw,2rem)] sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
