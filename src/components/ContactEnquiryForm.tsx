"use client";

import React, { useState } from "react";
import { MessageCircle } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const ENQUIRY_TYPES = [
  "Product Order / Price Request",
  "Bulk / Wholesale Enquiry",
  "Delivery Enquiry",
  "General Customer Support",
];

export default function ContactEnquiryForm() {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [enquiryType, setEnquiryType] = useState(ENQUIRY_TYPES[0]);
  const [productName, setProductName] = useState("All / Multiple Products");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = [
      `Hello Comfort Wash,`,
      `Enquiry Type: ${enquiryType}`,
      `Product: ${productName}`,
      name.trim() ? `Name: ${name.trim()}` : null,
      location.trim() ? `Location: ${location.trim()}` : null,
      notes.trim() ? `Details: ${notes.trim()}` : null,
    ].filter(Boolean);

    const url = getWhatsAppUrl(parts.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-[#102B1A]/10 bg-white p-7 shadow-sm sm:p-10"
    >
      <div>
        <h2 className="font-display text-2xl font-extrabold text-[#102B1A]">
          Send a WhatsApp Enquiry
        </h2>
        <p className="mt-1.5 text-sm text-[#102B1A]/75">
          Fill in your details below to open WhatsApp with a prefilled message
          for our team.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#102B1A]"
          >
            Your Name
          </label>
          <input
            id="enquiry-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Amina Bello"
            className="mt-1.5 w-full rounded-xl border border-[#102B1A]/20 bg-[#F7F9EE] px-4 py-3 text-sm text-[#102B1A] focus:border-[#08752C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#08752C]/20"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-location"
            className="block text-xs font-semibold uppercase tracking-wider text-[#102B1A]"
          >
            City / Delivery Location
          </label>
          <input
            id="enquiry-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Ikeja, Lagos"
            className="mt-1.5 w-full rounded-xl border border-[#102B1A]/20 bg-[#F7F9EE] px-4 py-3 text-sm text-[#102B1A] focus:border-[#08752C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#08752C]/20"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-type"
            className="block text-xs font-semibold uppercase tracking-wider text-[#102B1A]"
          >
            Enquiry Type
          </label>
          <select
            id="enquiry-type"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#102B1A]/20 bg-[#F7F9EE] px-4 py-3 text-sm text-[#102B1A] focus:border-[#08752C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#08752C]/20"
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="enquiry-product"
            className="block text-xs font-semibold uppercase tracking-wider text-[#102B1A]"
          >
            Product
          </label>
          <select
            id="enquiry-product"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#102B1A]/20 bg-[#F7F9EE] px-4 py-3 text-sm text-[#102B1A] focus:border-[#08752C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#08752C]/20"
          >
            <option value="All / Multiple Products">
              All / Multiple Products
            </option>
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-notes"
          className="block text-xs font-semibold uppercase tracking-wider text-[#102B1A]"
        >
          Message / Quantity Needed
        </label>
        <textarea
          id="enquiry-notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us the sizes or quantities you need, or any delivery questions..."
          className="mt-1.5 w-full rounded-xl border border-[#102B1A]/20 bg-[#F7F9EE] px-4 py-3 text-sm text-[#102B1A] focus:border-[#08752C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#08752C]/20"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#08752C] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#19A83F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#08752C] focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-4 w-4 text-[#F5D619]" aria-hidden="true" />
        <span>Continue to WhatsApp</span>
      </button>

      <p className="text-center text-xs text-[#102B1A]/60">
        Clicking above opens WhatsApp with your enquiry details ready to send.
      </p>
    </form>
  );
}
