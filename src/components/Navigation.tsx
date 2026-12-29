"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle, Phone } from "lucide-react";
import BrandMark from "./BrandMark";
import { CONTACT_INFO, getWhatsAppUrl } from "@/lib/whatsapp";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/#about", label: "About Us" },
  { href: "/#contact", label: "Contact" },
];

function isNavItemActive(href: string, pathname: string) {
  const route = href.split("#")[0] || "/";
  if (route === "/") return href === "/" && pathname === "/";
  return pathname === route || pathname.startsWith(`${route}/`);
}

export default function Navigation() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isHomeTop = pathname === "/" && !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isHomeTop
        ? "bg-[#f5f1e9]/90 text-[#172019] backdrop-blur-md"
          : "border-b border-[#172019]/10 bg-[#f5f1e9]/95 text-[#172019] shadow-sm backdrop-blur-md"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#F5D619] focus:px-4 focus:py-2 focus:font-semibold focus:text-[#102B1A]"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary navigation"
        className="cw-container flex h-18 items-center justify-between gap-4"
      >
        <Link
          href="/"
          className="shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9E62B]"
        >
          <BrandMark variant="dark" />
        </Link>

        {/* Desktop & Tablet links */}
        <div className="hidden items-center gap-5 md:flex lg:gap-9">
          {NAV_LINKS.map((item) => {
            const active = isNavItemActive(item.href, pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#19A83F] ${
                  active
                    ? isHomeTop
                    ? "text-[#08752C]"
                      : "text-[#08752C] underline decoration-[#F5D619] decoration-2 underline-offset-8"
                    : "text-[#172019]/80 hover:text-[#08752C]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <a
            href={CONTACT_INFO.phoneHref}
            className={`hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition xl:inline-flex ${
              isHomeTop
                ? "text-[#172019]/80 hover:bg-[#172019]/5"
                : "text-[#102B1A]/80 hover:bg-[#102B1A]/5"
            }`}
            aria-label={`Call ${CONTACT_INFO.phoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{CONTACT_INFO.phoneDisplay}</span>
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#F5D619] px-4 py-2.5 text-sm font-semibold text-[#102B1A] shadow-sm transition hover:bg-[#B9E62B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#08752C] lg:px-5"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>Order Now</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition md:hidden ${
            isHomeTop
              ? "text-[#172019] hover:bg-[#172019]/5"
              : "text-[#102B1A] hover:bg-[#102B1A]/5"
          }`}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#102B1A]/10 bg-[#F7F9EE] px-4 pb-6 pt-4 text-[#102B1A] shadow-lg md:hidden"
        >
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((item) => {
              const active = isNavItemActive(item.href, pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl px-4 py-3 text-base font-medium transition ${
                    active
                      ? "bg-[#08752C] text-white"
                      : "text-[#102B1A] hover:bg-[#08752C]/10"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#102B1A]/10 pt-4">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#08752C] px-5 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4 text-[#F5D619]" />
              <span>Order via WhatsApp ({CONTACT_INFO.whatsappDisplay})</span>
            </a>
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#102B1A]/20 bg-white px-5 py-3 text-sm font-semibold text-[#102B1A]"
            >
              <Phone className="h-4 w-4 text-[#08752C]" />
              <span>Call {CONTACT_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
