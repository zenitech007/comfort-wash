import React from "react";
import { MessageCircle, Phone, Package, Truck } from "lucide-react";
import {
  CONTACT_INFO,
  getBulkOrderWhatsAppUrl,
  getDeliveryWhatsAppUrl,
} from "@/lib/whatsapp";

export default function DeliverySection() {
  return (
    <section
      id="contact"
      aria-labelledby="delivery-heading"
      className="scroll-mt-20 bg-[#F7F9EE] py-20 text-[#102B1A] sm:py-28"
    >
      <div className="cw-container">
        <div className="rounded-[2rem] border border-[#102B1A]/10 bg-white p-8 shadow-sm sm:p-12 lg:p-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#08752C]">
                Ordering &amp; Delivery
              </p>
              <h2
                id="delivery-heading"
                className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#102B1A] sm:text-5xl"
              >
                YOUR PRODUCTS.{" "}
                <span className="text-[#08752C]">
                  DELIVERED WITH CONVENIENCE.
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#102B1A]/75 sm:text-lg">
                Order your Comfort Wash essentials and contact our team to
                arrange delivery for your home, office, school, or retail
                business.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={getDeliveryWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#08752C] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#19A83F]"
                >
                  <MessageCircle className="h-4 w-4 text-[#F5D619]" />
                  <span>Order via WhatsApp</span>
                </a>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#102B1A]/20 bg-[#F7F9EE] px-7 py-3.5 text-sm font-semibold text-[#102B1A] transition hover:border-[#08752C]"
                >
                  <Phone className="h-4 w-4 text-[#08752C]" />
                  <span>Call {CONTACT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="rounded-2xl bg-[#F7F9EE] p-6">
                <MessageCircle className="h-6 w-6 text-[#08752C]" />
                <h3 className="mt-3 font-display text-base font-bold">
                  WhatsApp Ordering
                </h3>
                <p className="mt-1.5 text-sm text-[#102B1A]/75">
                  Chat directly on{" "}
                  <span className="font-semibold text-[#102B1A]">
                    {CONTACT_INFO.whatsappDisplay}
                  </span>{" "}
                  for current prices, available sizes, and order confirmation.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F7F9EE] p-6">
                <Phone className="h-6 w-6 text-[#08752C]" />
                <h3 className="mt-3 font-display text-base font-bold">
                  Telephone Support
                </h3>
                <p className="mt-1.5 text-sm text-[#102B1A]/75">
                  Prefer a call? Reach our team on{" "}
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="font-semibold text-[#08752C] underline"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>{" "}
                  during business hours.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F7F9EE] p-6">
                <Truck className="h-6 w-6 text-[#08752C]" />
                <h3 className="mt-3 font-display text-base font-bold">
                  Delivery Availability
                </h3>
                <p className="mt-1.5 text-sm text-[#102B1A]/75">
                  Share your location when ordering so our team can confirm
                  delivery options and timelines.
                </p>
              </div>

              <a
                href={getBulkOrderWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-[#102B1A] p-6 text-white transition hover:bg-[#08752C]"
              >
                <Package className="h-6 w-6 text-[#F5D619]" />
                <h3 className="mt-3 font-display text-base font-bold">
                  Bulk &amp; Wholesale
                </h3>
                <p className="mt-1.5 text-sm text-white/80">
                  Stocking a store, school, or office? Tap to request bulk
                  pricing via WhatsApp.
                </p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
