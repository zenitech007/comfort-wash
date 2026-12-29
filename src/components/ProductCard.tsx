import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Product } from "@/types/product";
import WhatsAppButton from "./WhatsAppButton";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const hasPrice = typeof product.price === "number";

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#102B1A]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Studio Image */}
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#F7F9EE]"
      >
        <Image
          src={product.images.studio}
          alt={product.images.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[#102B1A]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#B9E62B] backdrop-blur-sm sm:left-4 sm:top-4">
          {product.category}
        </span>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-xl font-bold text-[#102B1A]">
              <Link
                href={`/products/${product.slug}`}
                className="transition-colors hover:text-[#08752C]"
              >
                {product.name}
              </Link>
            </h3>
            <span className="shrink-0 rounded-full bg-[#F7F9EE] px-3 py-1 text-xs font-semibold text-[#08752C] ring-1 ring-[#08752C]/15">
              {hasPrice
                ? `₦${product.price!.toLocaleString("en-NG")}`
                : "Request Price"}
            </span>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-[#102B1A]/75">
            {product.shortDescription}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {product.availableSizes.map((size) => (
              <span
                key={size}
                className="rounded-lg bg-[#F7F9EE] px-2.5 py-1 text-xs font-medium text-[#102B1A]/80"
              >
                {size}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-2.5 border-t border-[#102B1A]/10 pt-4 sm:flex-row sm:items-center">
          <WhatsAppButton
            productName={product.name}
            label="Order via WhatsApp"
            variant="primary"
            size="sm"
            className="flex-1"
          />
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center justify-center gap-1 rounded-full border border-[#102B1A]/15 px-4 py-2 text-xs font-semibold text-[#102B1A] transition hover:border-[#08752C] hover:text-[#08752C]"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
