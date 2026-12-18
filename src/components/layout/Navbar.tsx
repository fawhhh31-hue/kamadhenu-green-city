"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";

const NAV_LINKS = [
  { label: "Residences", href: "/properties" },
  { label: "Journal", href: "/journal" },
  { label: "Pricing", href: "/pricing" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({ transparentOverHero = false }: { transparentOverHero?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = transparentOverHero && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out ${
        isTransparent
          ? "bg-transparent text-[#F4F0E6] py-5"
          : "bg-[#F4F0E6]/95 backdrop-blur-md text-[#292720] border-b border-[#D8C7AC]/70 py-3.5 shadow-[0_4px_24px_-12px_rgba(41,39,32,0.12)]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Kamadhenu Green City Home"
        >
          <span
            className={`h-9 w-9 rounded-full flex items-center justify-center border transition-colors duration-300 ${
              isTransparent
                ? "border-[#F4F0E6]/40 bg-[#34483B]/40 text-[#F4F0E6]"
                : "border-[#34483B]/25 bg-[#34483B] text-[#F4F0E6]"
            }`}
          >
            <Compass className="w-4 h-4 stroke-[1.5]" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl tracking-[0.14em] font-medium">
              KAMADHENU
            </span>
            <span
              className={`text-[10px] tracking-[0.22em] font-sans mt-0.5 ${
                isTransparent ? "text-[#F4F0E6]/75" : "text-[#495744]"
              }`}
            >
              GREEN CITY
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-sans font-medium tracking-wide transition-colors duration-200 py-1 ${
                  isTransparent
                    ? active
                      ? "text-[#F4F0E6]"
                      : "text-[#F4F0E6]/85 hover:text-[#F4F0E6]"
                    : active
                      ? "text-[#34483B]"
                      : "text-[#292720]/75 hover:text-[#34483B]"
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] transition-all duration-300 ${
                    isTransparent ? "bg-[#B69A68]" : "bg-[#34483B]"
                  } ${active ? "w-full" : "w-0 group-hover:w-full"}`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            href="/login"
            className={`px-4 py-2 rounded-full text-sm font-sans font-medium transition-colors duration-200 ${
              isTransparent
                ? "text-[#F4F0E6] hover:bg-[#F4F0E6]/15"
                : "text-[#292720] hover:bg-[#E6DCCB]/70"
            }`}
          >
            Login
          </Link>
          <Button
            href="/dashboard?tab=list-property"
            variant={isTransparent ? "terracotta" : "primary"}
            size="sm"
          >
            List Property
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className={`lg:hidden h-10 w-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            isTransparent
              ? "text-[#F4F0E6] hover:bg-[#F4F0E6]/15"
              : "text-[#292720] hover:bg-[#E6DCCB]"
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F4F0E6] text-[#292720] border-t border-[#D8C7AC] px-6 py-6 space-y-4">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-sans font-medium text-[#292720] border-b border-[#D8C7AC]/50"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 flex flex-col gap-3">
            <Button href="/login" variant="secondary" className="w-full">
              Sign In
            </Button>
            <Button href="/dashboard?tab=list-property" variant="terracotta" className="w-full">
              List Property
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
