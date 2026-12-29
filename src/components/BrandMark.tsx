import React from "react";
import Image from "next/image";

interface BrandMarkProps {
  variant?: "light" | "dark";
  className?: string;
}

export default function BrandMark({
  variant = "dark",
  className = "",
}: BrandMarkProps) {
  const textColor = variant === "light" ? "text-white" : "text-[#102B1A]";
  const subColor = variant === "light" ? "text-[#B9E62B]" : "text-[#08752C]";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image src="/images/branding/logo.webp" alt="Comfort Wash logo" width={48} height={48} priority className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-base font-extrabold tracking-tight sm:text-lg ${textColor}`}>
          COMFORT WASH
        </span>
        <span className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${subColor}`}>
          The Freshness Experience
        </span>
      </span>
    </span>
  );
}
