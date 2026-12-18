import React from "react";
import { Check, Sparkles } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const PLANS = [
  {
    name: "Private Owner",
    price: "$490",
    period: "per residence",
    description:
      "For discerning homeowners presenting an architectural residence directly to our private buyer network.",
    badge: "Single Listing",
    featured: false,
    features: [
      "Full editorial monograph & gallery layout",
      "Architectural verification badge",
      "Direct private tour scheduling",
      "Owner analytics & inquiry ledger",
    ],
    cta: "List Your Residence",
    href: "/dashboard?role=owner",
  },
  {
    name: "Architectural Advisor",
    price: "$1,250",
    period: "per month",
    description:
      "For boutique brokerages and senior estate advisors managing a curated portfolio of luxury properties.",
    badge: "Most Selected",
    featured: true,
    features: [
      "Up to 15 active architectural listings",
      "Priority placement in Homepage Collections",
      "Dedicated Agent CRM & private client dossiers",
      "Bespoke floor plan & topographic presentation",
      "Concierge buyer matching",
    ],
    cta: "Join as Advisor",
    href: "/dashboard?role=agent",
  },
  {
    name: "Development Studio",
    price: "$2,800",
    period: "per month",
    description:
      "For architectural builders, sustainable developers, and family offices launching multi-unit estates.",
    badge: "Institutional",
    featured: false,
    features: [
      "Unlimited residences & commercial assets",
      "Investment yield & ESG reporting modules",
      "Dedicated editorial feature in The Journal",
      "Builder inventory & unit reservation ledger",
    ],
    cta: "Partner With Kamadhenu",
    href: "/dashboard?role=builder",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F0E6] text-[#292720]">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge tone="gold" className="mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#B69A68]" />
            Membership &amp; Stewardship
          </Badge>
          <h1 className="font-display text-4xl sm:text-5xl text-[#292720] font-normal">
            Thoughtful Presentation for Extraordinary Homes
          </h1>
          <p className="mt-4 text-base text-[#292720]/75 leading-relaxed">
            Every listing on Kamadhenu Green City is reviewed for architectural merit, natural
            materiality, and verified provenance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 flex flex-col justify-between border transition-all ${
                plan.featured
                  ? "bg-[#34483B] text-[#F4F0E6] border-[#B69A68]/60 shadow-xl"
                  : "bg-[#E6DCCB]/60 text-[#292720] border-[#D8C7AC]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span
                    className={`text-xs font-sans tracking-[0.16em] uppercase ${
                      plan.featured ? "text-[#B69A68]" : "text-[#495744]"
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>

                <h2 className="font-display text-3xl font-normal">
                  {plan.name}
                </h2>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-4xl">{plan.price}</span>
                  <span
                    className={`text-sm ${
                      plan.featured ? "text-[#D8C7AC]" : "text-[#495744]"
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>

                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    plan.featured ? "text-[#F4F0E6]/80" : "text-[#292720]/75"
                  }`}
                >
                  {plan.description}
                </p>

                <ul className="mt-8 space-y-3 border-t border-current/15 pt-6">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          plan.featured ? "text-[#B69A68]" : "text-[#34483B]"
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <Button
                  href={plan.href}
                  variant={plan.featured ? "gold" : "primary"}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
