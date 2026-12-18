"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Check } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#34483B] text-[#F4F0E6] border-t border-[#495744]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#F4F0E6]/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="h-9 w-9 rounded-full border border-[#B69A68]/50 bg-[#495744]/60 flex items-center justify-center text-[#F4F0E6]">
                <Compass className="w-4 h-4 stroke-[1.5]" />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-xl tracking-[0.14em] font-medium">
                  KAMADHENU
                </span>
                <span className="text-[10px] tracking-[0.22em] text-[#D8C7AC] mt-0.5">
                  GREEN CITY
                </span>
              </div>
            </Link>
            <p className="font-serif italic text-lg text-[#F4F0E6]/85 leading-relaxed max-w-sm">
              Curating nature-inspired residences, contemporary villas, and
              enduring architectural investments across the world&apos;s calmest
              landscapes.
            </p>
            <p className="text-xs text-[#D8C7AC]/80 font-sans">
              Private Advisory: +1 (805) 555-0194 &middot; concierge@verdanestates.com
            </p>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-sans font-medium tracking-[0.16em] text-[#B69A68] uppercase">
              Collections
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F4F0E6]/80">
              <li>
                <Link href="/properties?collection=exceptional-residences" className="hover:text-[#F4F0E6] transition-colors">
                  Exceptional Villas
                </Link>
              </li>
              <li>
                <Link href="/properties?collection=nature-surrounded" className="hover:text-[#F4F0E6] transition-colors">
                  Nature Sanctuaries
                </Link>
              </li>
              <li>
                <Link href="/properties?collection=modern-urban" className="hover:text-[#F4F0E6] transition-colors">
                  Modern Urban Living
                </Link>
              </li>
              <li>
                <Link href="/properties?collection=investment" className="hover:text-[#F4F0E6] transition-colors">
                  Investment Assets
                </Link>
              </li>
            </ul>
          </div>

          {/* Marketplace */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-sans font-medium tracking-[0.16em] text-[#B69A68] uppercase">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F4F0E6]/80">
              <li>
                <Link href="/properties" className="hover:text-[#F4F0E6] transition-colors">
                  Browse Residences
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-[#F4F0E6] transition-colors">
                  Advisory Dashboards
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#F4F0E6] transition-colors">
                  Membership &amp; Plans
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-[#F4F0E6] transition-colors">
                  Architectural Journal
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F4F0E6] transition-colors">
                  Private Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Private Dispatch */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-sans font-medium tracking-[0.16em] text-[#B69A68] uppercase">
              The Private Dispatch
            </h4>
            <p className="text-sm text-[#F4F0E6]/80 leading-relaxed">
              Receive seasonal monographs of newly listed architectural homes
              and off-market estates before public release.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2.5 rounded-xl bg-[#495744] border border-[#B69A68]/40 px-4 py-3 text-sm text-[#F4F0E6]">
                <Check className="w-4 h-4 text-[#B69A68]" />
                <span>Welcome to the Kamadhenu Green City Dispatch.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email for Private Dispatch"
                  className="h-11 flex-1 rounded-full bg-[#495744]/70 border border-[#F4F0E6]/20 px-4 text-sm text-[#F4F0E6] placeholder:text-[#F4F0E6]/50 focus:border-[#B69A68] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="h-11 w-11 rounded-full bg-[#B87559] hover:bg-[#a36348] text-[#F4F0E6] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D8C7AC]/75 font-sans">
          <p>&copy; 2026 Kamadhenu Green City. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-[#F4F0E6] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-[#F4F0E6] transition-colors">
              Terms of Stewardship
            </Link>
            <Link href="/login" className="hover:text-[#F4F0E6] transition-colors">
              Member Portal
            </Link>
            <a
              href="https://www.youtube.com/live/gCvXlQPK6Bo?si=DpJVNWrMZRvktM-w"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B69A68] transition-colors"
            >
              YouTube Live
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
