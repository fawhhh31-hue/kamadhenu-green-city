import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Leaf, ShieldCheck, TrendingUp } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSearch } from "@/components/home/HeroSearch";
import { PropertyCard } from "@/components/property/PropertyCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Divider } from "@/components/ui/Divider";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  AnimatedCounter,
} from "@/components/ui/Motion";
import {
  PROPERTIES,
  DESTINATIONS,
  JOURNAL_ARTICLES,
} from "@/data/properties";

export default function HomePage() {
  const exceptionalResidences = PROPERTIES.filter(
    (p) => p.collection === "exceptional-residences"
  );
  const natureResidences = PROPERTIES.filter(
    (p) => p.collection === "nature-surrounded"
  );
  const urbanResidences = PROPERTIES.filter(
    (p) => p.collection === "modern-urban"
  );
  const investmentProperty = PROPERTIES.find(
    (p) => p.collection === "investment"
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F0E6] text-[#292720]">
      <Navbar transparentOverHero />

      <main className="flex-1">
        {/* 1. CINEMATIC FULL-WIDTH ARCHITECTURAL HERO */}
        <section className="relative min-h-[92vh] w-full flex pt-28 pb-14 sm:pb-20 overflow-hidden">
          <Image
            src="/images/hero-villa.jpg"
            alt="Contemporary travertine and cedar villa surrounded by mature olive and cypress trees in warm golden hour sunlight"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Sophisticated dark translucent overlay only where needed for legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#292720]/80 via-[#292720]/30 to-[#292720]/45" />

          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full flex flex-col justify-between gap-12">
            <HeroSearch />

            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-sans tracking-[0.22em] text-[#D8C7AC] uppercase mb-5">
                <span className="h-px w-8 bg-[#B69A68]" />
                Curated Architectural Residences
              </p>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] text-[#F4F0E6] font-normal leading-[1.08] tracking-[-0.015em]">
                Real Estate
                <br />
                Website
              </h1>
              <p className="mt-5 font-sans text-base sm:text-lg text-[#F4F0E6]/88 max-w-xl leading-relaxed">
                Discover thoughtfully selected residences, exceptional
                architecture and properties that inspire a better way of living.
              </p>
            </div>
          </div>
        </section>

        {/* 2. ARCHITECTURAL PHILOSOPHY & COUNTERS */}
        <section className="py-20 sm:py-24 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <FadeIn className="lg:col-span-7">
              <p className="text-xs font-sans tracking-[0.2em] text-[#495744] uppercase mb-4">
                The Kamadhenu Standard
              </p>
              <blockquote className="font-serif italic text-3xl sm:text-4xl text-[#292720] leading-[1.28]">
                &ldquo;True luxury is quiet: stone that warms in afternoon sun,
                timber that ages with grace, and architecture that belongs to
                its landscape.&rdquo;
              </blockquote>
            </FadeIn>

            <FadeIn delay={0.15} className="lg:col-span-5 grid grid-cols-3 gap-6 border-t lg:border-t-0 lg:border-l border-[#D8C7AC] pt-8 lg:pt-0 lg:pl-10">
              <div>
                <p className="font-display text-3xl sm:text-4xl text-[#34483B]">
                  <AnimatedCounter value={148} suffix="+" />
                </p>
                <p className="mt-1.5 text-xs font-sans text-[#495744] leading-snug">
                  Curated Estates Worldwide
                </p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl text-[#34483B]">
                  <AnimatedCounter value={42} />
                </p>
                <p className="mt-1.5 text-xs font-sans text-[#495744] leading-snug">
                  Partner Architectural Studios
                </p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl text-[#34483B]">
                  <AnimatedCounter value={94} suffix="%" />
                </p>
                <p className="mt-1.5 text-xs font-sans text-[#495744] leading-snug">
                  Verified Sustainable Materials
                </p>
              </div>
            </FadeIn>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Divider withLeaf />
        </div>

        {/* 2.5 FEATURED YOUTUBE LIVE SHOWCASE */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-2xl bg-[#E6DCCB]/65 border border-[#D8C7AC] p-6 sm:p-10">
            <div className="lg:col-span-5 space-y-5">
              <Badge tone="terracotta">Live Broadcast &amp; Tour</Badge>
              <h2 className="font-display text-3xl sm:text-4xl text-[#292720] font-normal leading-tight">
                Kamadhenu Green City Architectural Showcase
              </h2>
              <p className="font-serif italic text-xl text-[#495744]">
                Experience our residences, natural landscaping, and live site
                walkthroughs in real time.
              </p>
              <div className="pt-2">
                <Button
                  href="https://www.youtube.com/live/gCvXlQPK6Bo?si=DpJVNWrMZRvktM-w"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  Watch on YouTube
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-[#D8C7AC] bg-[#292720] shadow-md">
                <iframe
                  src="https://www.youtube.com/embed/gCvXlQPK6Bo?si=DpJVNWrMZRvktM-w"
                  title="Kamadhenu Green City Live Architectural Showcase"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. COLLECTION: EXCEPTIONAL RESIDENCES */}
        <section className="py-20 sm:py-24 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-sans tracking-[0.2em] text-[#B87559] uppercase mb-2.5">
                Collection I
              </p>
              <h2 className="font-display text-3xl sm:text-5xl text-[#292720] font-normal">
                Exceptional Residences
              </h2>
              <p className="mt-3 text-base text-[#292720]/70 max-w-xl">
                Private villas and coastal estates defined by limestone, cedar,
                and serene architectural proportion.
              </p>
            </div>
            <Button
              href="/properties?collection=exceptional-residences"
              variant="secondary"
            >
              Explore Collection
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {exceptionalResidences.map((property) => (
              <StaggerItem key={property.id}>
                <PropertyCard property={property} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* 4. COLLECTION: HOMES SURROUNDED BY NATURE */}
        <section className="py-20 sm:py-24 bg-[#E6DCCB]/65 border-y border-[#D8C7AC]/80">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-sans tracking-[0.2em] text-[#34483B] uppercase mb-2.5">
                  <Leaf className="w-3.5 h-3.5 text-[#495744]" />
                  <span>Collection II</span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl text-[#292720] font-normal">
                  Homes Surrounded by Nature
                </h2>
                <p className="mt-3 text-base text-[#292720]/70 max-w-xl">
                  Woodland sanctuaries and botanical courtyard residences crafted
                  to coexist with mature trees, stone, and wild gardens.
                </p>
              </div>
              <Button
                href="/properties?collection=nature-surrounded"
                variant="primary"
              >
                View Nature Sanctuaries
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {natureResidences.map((property) => (
                <StaggerItem key={property.id}>
                  <PropertyCard property={property} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* 5. COLLECTION: MODERN URBAN LIVING */}
        <section className="py-20 sm:py-24 max-w-7xl mx-auto px-5 sm:px-8">
          {urbanResidences[0] && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <FadeIn className="lg:col-span-7 relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#D8C7AC]">
                <Image
                  src={urbanResidences[0].image}
                  alt={urbanResidences[0].title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </FadeIn>

              <FadeIn delay={0.12} className="lg:col-span-5 space-y-6">
                <Badge tone="sage">Collection III &middot; Modern Urban Living</Badge>
                <h2 className="font-display text-3xl sm:text-5xl text-[#292720] font-normal leading-tight">
                  Warm Minimalism Above the Canopy
                </h2>
                <p className="font-serif italic text-xl text-[#495744]">
                  {urbanResidences[0].editorialQuote}
                </p>
                <p className="text-base text-[#292720]/75 leading-relaxed">
                  {urbanResidences[0].description}
                </p>
                <div className="pt-2 grid grid-cols-3 gap-4 border-y border-[#D8C7AC] py-4">
                  <div>
                    <p className="text-xs text-[#495744]">Residence</p>
                    <p className="font-display text-lg text-[#292720]">
                      {urbanResidences[0].title}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#495744]">Location</p>
                    <p className="font-sans font-medium text-sm text-[#292720] mt-1">
                      {urbanResidences[0].location}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#495744]">Guide Price</p>
                    <p className="font-display text-lg text-[#34483B]">
                      {urbanResidences[0].priceFormatted}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Button href={`/properties/${urbanResidences[0].slug}`} variant="primary">
                    Inspect Residence
                    <ArrowUpRight className="w-4 h-4" />
                  </Button>
                  <Button href="/properties?collection=modern-urban" variant="secondary">
                    All Urban Residences
                  </Button>
                </div>
              </FadeIn>
            </div>
          )}
        </section>

        {/* 6. COLLECTION: INVESTMENT OPPORTUNITIES */}
        {investmentProperty && (
          <section className="py-20 sm:py-24 bg-[#34483B] text-[#F4F0E6]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <FadeIn className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#495744] border border-[#B69A68]/40 text-xs font-sans tracking-wide text-[#D8C7AC]">
                  <TrendingUp className="w-3.5 h-3.5 text-[#B69A68]" />
                  <span>Collection IV &middot; Investment Opportunities</span>
                </div>

                <h2 className="font-display text-3xl sm:text-5xl font-normal leading-tight">
                  Enduring Assets Built for Architectural Longevity
                </h2>

                <p className="text-base text-[#F4F0E6]/80 leading-relaxed">
                  {investmentProperty.description}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 pt-2">
                  <div className="rounded-xl bg-[#495744]/55 border border-[#F4F0E6]/12 p-4">
                    <p className="text-xs text-[#D8C7AC]">Net Annual Yield</p>
                    <p className="font-display text-2xl text-[#B69A68] mt-1">
                      7.8%
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#495744]/55 border border-[#F4F0E6]/12 p-4">
                    <p className="text-xs text-[#D8C7AC]">Offering Price</p>
                    <p className="font-display text-2xl text-[#F4F0E6] mt-1">
                      {investmentProperty.priceFormatted}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#495744]/55 border border-[#F4F0E6]/12 p-4 col-span-2 sm:col-span-1">
                    <p className="text-xs text-[#D8C7AC]">Certification</p>
                    <p className="font-sans font-medium text-sm text-[#F4F0E6] mt-2 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#B69A68]" />
                      LEED Platinum
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Button href={`/properties/${investmentProperty.slug}`} variant="gold">
                    Review Investment Dossier
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  <Button
                    href="/dashboard?role=builder"
                    variant="ghost"
                    className="text-[#F4F0E6] border-[#F4F0E6]/25 hover:bg-[#495744]"
                  >
                    Developer &amp; Builder Portal
                  </Button>
                </div>
              </FadeIn>

              <FadeIn delay={0.12} className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#B69A68]/30">
                <Image
                  src={investmentProperty.image}
                  alt={investmentProperty.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </FadeIn>
            </div>
          </section>
        )}

        {/* 7. DISCOVER DESTINATIONS */}
        <section className="py-20 sm:py-24 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-sans tracking-[0.2em] text-[#495744] uppercase mb-2.5">
                Landscapes &amp; Neighbourhoods
              </p>
              <h2 className="font-display text-3xl sm:text-5xl text-[#292720] font-normal">
                Discover Destinations
              </h2>
            </div>
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 text-sm font-sans font-medium text-[#34483B] hover:text-[#B87559] transition-colors"
            >
              View All Locations
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DESTINATIONS.map((dest) => (
              <StaggerItem key={dest.name}>
                <Link
                  href={`/properties?location=${encodeURIComponent(dest.country)}`}
                  className="group block relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#D8C7AC]"
                >
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#292720]/85 via-[#292720]/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-[#F4F0E6]">
                    <p className="text-xs font-sans tracking-[0.16em] text-[#D8C7AC] uppercase">
                      {dest.country} &middot; {dest.listingsCount} Estates
                    </p>
                    <h3 className="font-display text-2xl mt-1">{dest.name}</h3>
                    <p className="text-xs text-[#F4F0E6]/80 mt-2 line-clamp-2">
                      {dest.tagline}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* 8. EDITORIAL JOURNAL PREVIEW */}
        <section className="py-20 sm:py-24 bg-[#D8C7AC]/35 border-t border-[#D8C7AC]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-xs font-sans tracking-[0.2em] text-[#495744] uppercase mb-2.5">
                  The Kamadhenu Monograph
                </p>
                <h2 className="font-display text-3xl sm:text-5xl text-[#292720] font-normal">
                  Notes on Architecture &amp; Living
                </h2>
              </div>
              <Button href="/journal" variant="secondary">
                Read the Journal
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {JOURNAL_ARTICLES.map((article) => (
                <Link
                  key={article.slug}
                  href={`/journal#${article.slug}`}
                  className="group flex flex-col rounded-2xl bg-[#F4F0E6] border border-[#D8C7AC] overflow-hidden hover:border-[#B69A68] transition-colors"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between text-xs font-sans text-[#495744] mb-3">
                      <span className="font-medium text-[#B87559]">{article.category}</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-display text-xl text-[#292720] leading-snug group-hover:text-[#34483B] transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#292720]/70 line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
