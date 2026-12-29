import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Phone } from "lucide-react";
import {
  PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import { getProductJsonLd } from "@/lib/seo";
import { CONTACT_INFO } from "@/lib/whatsapp";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProductCard from "@/components/ProductCard";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | COMFORT WASH`,
      description: product.shortDescription,
      images: [
        { url: product.images.studio, alt: product.images.alt },
        { url: product.images.lifestyle, alt: product.images.alt },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product, 3);
  const hasPrice = typeof product.price === "number";
  const jsonLd = getProductJsonLd(product);

  return (
    <div className="bg-[#F7F9EE] pt-24 text-[#102B1A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="cw-container pb-20">
        {/* Back link */}
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#08752C] transition hover:text-[#102B1A]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to All Products</span>
        </Link>

        {/* Main Product Section */}
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Image Gallery */}
          <div className="space-y-4 lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-[#102B1A]/10 bg-white shadow-sm">
              <Image
                src={product.images.studio}
                alt={product.images.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-3"
              />
            </div>
            <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-[#102B1A]/10 bg-white shadow-sm">
              <Image
                src={product.images.lifestyle}
                alt={`${product.name} in everyday setting`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="rounded-3xl border border-[#102B1A]/10 bg-white p-7 shadow-sm sm:p-10 lg:sticky lg:top-24 lg:col-span-6">
            <span className="inline-block rounded-full bg-[#F7F9EE] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#08752C] ring-1 ring-[#08752C]/20">
              {product.category}
            </span>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102B1A] sm:text-5xl">
              {product.name}
            </h1>

            <div className="mt-5 flex items-center gap-3">
              <span className="rounded-2xl bg-[#102B1A] px-4 py-2 font-display text-lg font-bold text-[#F5D619]">
                {hasPrice
                  ? `₦${product.price!.toLocaleString("en-NG")}`
                  : "Request Price"}
              </span>
              {!hasPrice && (
                <span className="text-xs text-[#102B1A]/70">
                  Contact us on WhatsApp for current retail &amp; bulk pricing
                </span>
              )}
            </div>

            <p className="mt-6 text-base leading-relaxed text-[#102B1A]/80">
              {product.description}
            </p>

            {/* Available Sizes */}
            <div className="mt-6">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[#102B1A]">
                Packaging &amp; Sizes
              </h2>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.availableSizes.map((size) => (
                  <span
                    key={size}
                    className="rounded-xl border border-[#102B1A]/15 bg-[#F7F9EE] px-3.5 py-2 text-xs font-semibold text-[#102B1A]"
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div className="mt-6">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[#102B1A]">
                Key Highlights
              </h2>
              <ul className="mt-3 space-y-2">
                {product.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#102B1A]/80"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#08752C]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Usage Instructions */}
            {product.usageInstructions && (
              <div className="mt-6 rounded-2xl bg-[#F7F9EE] p-5">
                <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[#08752C]">
                  Usage Guide
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#102B1A]/80">
                  {product.usageInstructions}
                </p>
              </div>
            )}

            {/* Ordering Actions */}
            <div className="mt-8 flex flex-col gap-3 border-t border-[#102B1A]/10 pt-6 sm:flex-row">
              <WhatsAppButton
                productName={product.name}
                label={`Order ${product.name} on WhatsApp`}
                variant="primary"
                size="lg"
                className="flex-1"
              />
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#102B1A]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#102B1A] transition hover:border-[#08752C]"
              >
                <Phone className="h-4 w-4 text-[#08752C]" aria-hidden="true" />
                <span>Call {CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section
          aria-labelledby="related-heading"
          className="mt-20 border-t border-[#102B1A]/10 pt-16"
        >
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#08752C]">
                Complete Your Routine
              </p>
              <h2
                id="related-heading"
                className="mt-2 font-display text-2xl font-extrabold text-[#102B1A] sm:text-3xl"
              >
                MORE FROM COMFORT WASH
              </h2>
            </div>
            <Link
              href="/products"
              className="text-sm font-semibold text-[#08752C] hover:underline"
            >
              View All
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
