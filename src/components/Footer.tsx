import React from "react";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import BrandMark from "./BrandMark";
import { CONTACT_INFO, getWhatsAppUrl } from "@/lib/whatsapp";
import { PRODUCTS } from "@/data/products";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#102B1A] text-white">
      <div className="cw-container py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <BrandMark variant="light" />
            <p className="text-sm font-medium text-[#B9E62B]">
              {CONTACT_INFO.slogan}
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-white/75">
              Everyday cleaning and personal-care essentials crafted for homes,
              offices, schools, and businesses across Nigeria.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[#F5D619]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/" className="transition hover:text-[#B9E62B]">
                  Homepage
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="transition hover:text-[#B9E62B]"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-[#B9E62B]">
                  About Comfort Wash
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-[#B9E62B]"
                >
                  Contact &amp; Enquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[#F5D619]">
              Our Products
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="transition hover:text-[#B9E62B]"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Ordering */}
          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[#F5D619]">
              Order &amp; Support
            </h2>
            <div className="mt-4 space-y-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl bg-[#08752C] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#19A83F]"
              >
                <MessageCircle className="h-5 w-5 shrink-0 text-[#F5D619]" />
                <span>
                  <span className="block text-[11px] font-normal text-white/80">
                    WhatsApp Orders
                  </span>
                  {CONTACT_INFO.whatsappDisplay}
                </span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Phone className="h-5 w-5 shrink-0 text-[#B9E62B]" />
                <span>
                  <span className="block text-[11px] font-normal text-white/80">
                    Telephone
                  </span>
                  {CONTACT_INFO.phoneDisplay}
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {CONTACT_INFO.brandName}. All rights reserved.
          </p>
          <p className="font-medium text-[#B9E62B]">
            {CONTACT_INFO.campaignMessage}
          </p>
        </div>
      </div>
    </footer>
  );
}
