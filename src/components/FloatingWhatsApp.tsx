"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Comfort Wash on WhatsApp"
      className="fixed bottom-20 right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#08752C] text-sm font-semibold text-white shadow-lg ring-2 ring-[#F5D619]/70 transition hover:scale-105 hover:bg-[#19A83F] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#B9E62B] sm:bottom-5 sm:right-5 sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-3"
    >
      <MessageCircle className="h-5 w-5 text-[#F5D619]" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Order</span>
    </a>
  );
}
