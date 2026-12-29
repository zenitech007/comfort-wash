import type { Metadata } from "next";
import React from "react";
import { MessageCircle, Phone, Package, Truck } from "lucide-react";
import ContactEnquiryForm from "@/components/ContactEnquiryForm";
import {
  CONTACT_INFO,
  getBulkOrderWhatsAppUrl,
  getDeliveryWhatsAppUrl,
  getWhatsAppUrl,
} from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact & Orders",
  description:
    "Order Comfort Wash products via WhatsApp (07082064124) or telephone (09152610213). Enquire about retail, bulk, wholesale, and delivery.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#F7F9EE] pt-18 text-[#102B1A]">
      <section className="bg-[#102B1A] py-16 text-white sm:py-20">
        <div className="cw-container">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B9E62B]">
            Contact Comfort Wash
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            ORDER TODAY.{" "}
            <span className="text-[#F5D619]">LIVE BETTER!</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Reach our team directly on WhatsApp or by phone for product prices,
            available pack sizes, bulk orders, and delivery arrangements.
          </p>
        </div>
      </section>

      <section className="cw-container py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-3xl border border-[#08752C]/20 bg-[#08752C] p-6 text-white shadow-sm transition hover:bg-[#19A83F]"
            >
              <MessageCircle className="mt-0.5 h-6 w-6 shrink-0 text-[#F5D619]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B9E62B]">
                  Primary WhatsApp Line
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold">
                  {CONTACT_INFO.whatsappDisplay}
                </p>
                <p className="mt-1 text-sm text-white/85">
                  Tap to start a WhatsApp chat for orders and price enquiries.
                </p>
              </div>
            </a>

            <a
              href={CONTACT_INFO.phoneHref}
              className="flex items-start gap-4 rounded-3xl border border-[#102B1A]/10 bg-white p-6 shadow-sm transition hover:border-[#08752C]"
            >
              <Phone className="mt-0.5 h-6 w-6 shrink-0 text-[#08752C]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#08752C]">
                  Telephone Line
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#102B1A]">
                  {CONTACT_INFO.phoneDisplay}
                </p>
                <p className="mt-1 text-sm text-[#102B1A]/75">
                  Tap to call our customer support line directly.
                </p>
              </div>
            </a>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={getBulkOrderWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-2xl border border-[#102B1A]/10 bg-white p-5 transition hover:border-[#08752C]"
              >
                <Package className="mt-0.5 h-5 w-5 shrink-0 text-[#08752C]" />
                <div>
                  <h2 className="font-display text-sm font-bold text-[#102B1A]">
                    Bulk &amp; Wholesale Enquiries
                  </h2>
                  <p className="mt-1 text-xs text-[#102B1A]/75">
                    For supermarkets, schools, offices, and resellers.
                  </p>
                </div>
              </a>

              <a
                href={getDeliveryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-2xl border border-[#102B1A]/10 bg-white p-5 transition hover:border-[#08752C]"
              >
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#08752C]" />
                <div>
                  <h2 className="font-display text-sm font-bold text-[#102B1A]">
                    Delivery Enquiries
                  </h2>
                  <p className="mt-1 text-xs text-[#102B1A]/75">
                    Confirm delivery availability and dispatch options for your
                    area.
                  </p>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactEnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
