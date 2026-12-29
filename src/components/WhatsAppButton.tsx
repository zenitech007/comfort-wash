import React from "react";
import { MessageCircle } from "lucide-react";
import { getProductWhatsAppUrl, getWhatsAppUrl } from "@/lib/whatsapp";

interface WhatsAppButtonProps {
  productName?: string;
  sizeNote?: string;
  customMessage?: string;
  label?: string;
  variant?: "primary" | "secondary" | "dark" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function WhatsAppButton({
  productName,
  sizeNote,
  customMessage,
  label,
  variant = "primary",
  size = "md",
  className = "",
}: WhatsAppButtonProps) {
  const href = productName
    ? getProductWhatsAppUrl(productName, sizeNote)
    : getWhatsAppUrl(customMessage);

  const variantClasses = {
    primary:
      "bg-[#08752C] text-white hover:bg-[#19A83F] focus-visible:ring-[#08752C]",
    secondary:
      "bg-[#F5D619] text-[#102B1A] hover:bg-[#B9E62B] focus-visible:ring-[#F5D619]",
    dark: "bg-[#102B1A] text-white hover:bg-[#08752C] focus-visible:ring-[#102B1A]",
    outline:
      "border border-[#08752C]/30 bg-white text-[#08752C] hover:border-[#08752C] hover:bg-[#08752C]/5 focus-visible:ring-[#08752C]",
  }[variant];

  const sizeClasses = {
    sm: "px-3.5 py-2 text-xs gap-1.5",
    md: "px-5 py-2.5 text-sm gap-2",
    lg: "px-7 py-3.5 text-base gap-2.5",
  }[size];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        label ||
        (productName
          ? `Order ${productName} via WhatsApp`
          : "Order via WhatsApp")
      }
      className={`inline-flex items-center justify-center rounded-full font-semibold shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${variantClasses} ${sizeClasses} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label || "Order via WhatsApp"}</span>
    </a>
  );
}
