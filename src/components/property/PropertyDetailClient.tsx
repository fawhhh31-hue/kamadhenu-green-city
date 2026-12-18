"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Calendar,
  Compass,
  ShieldCheck,
  Leaf,
  Check,
  Phone,
  Mail,
  ArrowLeft,
} from "lucide-react";
import type { Property } from "@/data/properties";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Divider } from "@/components/ui/Divider";
import { PropertyCard } from "@/components/property/PropertyCard";

export function PropertyDetailClient({
  property,
  similar,
}: {
  property: Property;
  similar: Property[];
}) {
  const [activeImage, setActiveImage] = useState(0);
  const [activeFloor, setActiveFloor] = useState(0);
  const [inquirySent, setInquirySent] = useState(false);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
  };

  return (
    <main className="flex-1 pt-24 pb-24">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between">
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 text-sm font-sans text-[#495744] hover:text-[#34483B] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Residences
        </Link>
        <div className="flex items-center gap-2">
          {property.featured && <Badge tone="terracotta">Featured Estate</Badge>}
          {property.verified && (
            <Badge tone="sage">
              <ShieldCheck className="w-3.5 h-3.5 text-[#34483B]" />
              Architecturally Verified
            </Badge>
          )}
        </div>
      </div>

      {/* Magazine Architectural Gallery */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-9 relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#D8C7AC] bg-[#D8C7AC]">
            <Image
              src={property.gallery[activeImage] || property.image}
              alt={`${property.title} view ${activeImage + 1}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 75vw"
              className="object-cover transition-all duration-500"
            />
          </div>

          <div className="lg:col-span-3 grid grid-cols-4 lg:grid-cols-1 gap-3">
            {property.gallery.map((img, idx) => (
              <button
                key={img + idx}
                type="button"
                onClick={() => setActiveImage(idx)}
                className={`relative aspect-[4/3] lg:aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                  activeImage === idx
                    ? "border-[#34483B] shadow-md"
                    : "border-transparent opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={img}
                  alt={`${property.title} thumbnail ${idx + 1}`}
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Two-Column Layout */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Narrative, Specs, Amenities, Floor Plans, Map */}
        <div className="lg:col-span-8 space-y-10">
          {/* Header & Price */}
          <div className="border-b border-[#D8C7AC] pb-8">
            <div className="flex items-center gap-2 text-xs font-sans tracking-[0.16em] text-[#495744] uppercase mb-3">
              <MapPin className="w-3.5 h-3.5 text-[#B87559]" />
              <span>
                {property.location} &middot; {property.region}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
              <h1 className="font-display text-4xl sm:text-5xl text-[#292720] font-normal">
                {property.title}
              </h1>
              <p className="font-display text-3xl sm:text-4xl text-[#34483B] tabular-nums">
                {property.priceFormatted}
                {property.priceUnit && (
                  <span className="text-base font-sans text-[#495744]">
                    {property.priceUnit}
                  </span>
                )}
              </p>
            </div>

            <p className="mt-3 font-serif italic text-2xl text-[#495744]">
              {property.subtitle}
            </p>

            {/* Key Specifications Strip */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-5 gap-4 rounded-2xl bg-[#E6DCCB]/60 border border-[#D8C7AC] p-5">
              <div>
                <p className="text-xs text-[#495744] flex items-center gap-1.5">
                  <BedDouble className="w-3.5 h-3.5" /> Bedrooms
                </p>
                <p className="font-display text-xl text-[#292720] mt-1">
                  {property.bedrooms}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#495744] flex items-center gap-1.5">
                  <Bath className="w-3.5 h-3.5" /> Bathrooms
                </p>
                <p className="font-display text-xl text-[#292720] mt-1">
                  {property.bathrooms}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#495744] flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5" /> Interior
                </p>
                <p className="font-display text-xl text-[#292720] mt-1">
                  {property.areaSqFt.toLocaleString()} sq ft
                </p>
              </div>
              <div>
                <p className="text-xs text-[#495744] flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" /> Grounds
                </p>
                <p className="font-display text-xl text-[#292720] mt-1">
                  {property.lotSize}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#495744] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> Completed
                </p>
                <p className="font-display text-xl text-[#292720] mt-1">
                  {property.yearBuilt}
                </p>
              </div>
            </div>
          </div>

          {/* Architectural Description */}
          <div className="space-y-5">
            <h2 className="font-display text-2xl text-[#292720]">
              Architectural Narrative
            </h2>
            <blockquote className="pl-5 border-l-2 border-[#B69A68] font-serif italic text-xl text-[#34483B]">
              &ldquo;{property.editorialQuote}&rdquo;
            </blockquote>
            <p className="text-base text-[#292720]/85 leading-relaxed">
              {property.description}
            </p>
            <p className="text-sm font-sans text-[#495744]">
              Designed by <strong className="text-[#292720] font-medium">{property.architect}</strong>
            </p>
          </div>

          <Divider withLeaf />

          {/* Amenities & Sustainability */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-[#FAF7F0] border border-[#D8C7AC] p-6">
              <h3 className="font-display text-xl text-[#292720] mb-4">
                Residence Amenities
              </h3>
              <ul className="space-y-2.5">
                {property.amenities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#292720]/85"
                  >
                    <Check className="w-4 h-4 text-[#34483B] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#E6DCCB]/55 border border-[#D8C7AC] p-6">
              <h3 className="font-display text-xl text-[#292720] mb-4 flex items-center gap-2">
                <Leaf className="w-4 h-4 text-[#34483B]" />
                Ecological &amp; Material Spec
              </h3>
              <ul className="space-y-2.5">
                {property.sustainability.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#292720]/85"
                  >
                    <Check className="w-4 h-4 text-[#B87559] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Floor Plans */}
          <div className="rounded-2xl bg-[#FAF7F0] border border-[#D8C7AC] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="font-display text-2xl text-[#292720]">
                Spatial Floor Plans
              </h3>
              <div className="flex flex-wrap gap-2">
                {property.floorPlan.map((fp, idx) => (
                  <button
                    key={fp.level}
                    type="button"
                    onClick={() => setActiveFloor(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-sans font-medium transition-colors cursor-pointer ${
                      activeFloor === idx
                        ? "bg-[#34483B] text-[#F4F0E6]"
                        : "bg-[#E6DCCB] text-[#292720] hover:bg-[#D8C7AC]"
                    }`}
                  >
                    {fp.level}
                  </button>
                ))}
              </div>
            </div>

            {property.floorPlan[activeFloor] && (
              <div className="rounded-xl bg-[#F4F0E6] border border-[#D8C7AC] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-sans tracking-widest text-[#B87559] uppercase">
                    {property.floorPlan[activeFloor].level}
                  </p>
                  <p className="mt-1.5 text-base text-[#292720]">
                    {property.floorPlan[activeFloor].rooms}
                  </p>
                </div>
                <div className="text-left sm:text-right shrink-0">
                  <p className="text-xs text-[#495744]">Footprint</p>
                  <p className="font-display text-2xl text-[#34483B]">
                    {property.floorPlan[activeFloor].area}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Location Map Preview */}
          <div className="rounded-2xl bg-[#34483B] text-[#F4F0E6] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <div>
                <p className="text-xs tracking-[0.18em] text-[#B69A68] uppercase">
                  Site &amp; Topography
                </p>
                <h3 className="font-display text-2xl mt-1">{property.location}</h3>
              </div>
              <span className="text-xs font-data text-[#D8C7AC] bg-[#495744] px-3 py-1.5 rounded-full">
                {property.coordinates.lat.toFixed(4)}° N,{" "}
                {Math.abs(property.coordinates.lng).toFixed(4)}°{" "}
                {property.coordinates.lng < 0 ? "W" : "E"}
              </span>
            </div>

            {/* Clean Architectural Topographic Map Graphic */}
            <div className="relative h-56 rounded-xl bg-[#495744]/60 border border-[#F4F0E6]/15 overflow-hidden flex items-center justify-center">
              <svg
                viewBox="0 0 600 220"
                className="w-full h-full opacity-35"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M0 170 Q 150 110 300 150 T 600 120"
                  stroke="#D8C7AC"
                  strokeWidth="1.2"
                />
                <path
                  d="M0 130 Q 180 70 340 115 T 600 85"
                  stroke="#D8C7AC"
                  strokeWidth="1"
                />
                <path
                  d="M0 90 Q 200 35 380 75 T 600 50"
                  stroke="#B69A68"
                  strokeWidth="1"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="h-4 w-4 rounded-full bg-[#B87559] ring-8 ring-[#B87559]/25" />
                <span className="mt-3 px-3 py-1 rounded-full bg-[#F4F0E6] text-[#292720] text-xs font-medium shadow">
                  {property.title} &middot; {property.lotSize}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Agent & Private Viewing Panel */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
          <div className="rounded-2xl bg-[#E6DCCB]/75 border border-[#D8C7AC] p-6 sm:p-7 space-y-6">
            <div>
              <p className="text-xs font-sans tracking-[0.18em] text-[#495744] uppercase">
                Represented By
              </p>
              <h3 className="font-display text-2xl text-[#292720] mt-1">
                {property.agent.name}
              </h3>
              <p className="text-sm text-[#495744]">{property.agent.title}</p>
              <p className="text-xs text-[#292720]/65 mt-1">
                Languages: {property.agent.languages}
              </p>
            </div>

            <div className="space-y-2 text-sm text-[#292720]/85 border-y border-[#D8C7AC] py-4">
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#34483B]" />
                <span>{property.agent.phone}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#34483B]" />
                <span>{property.agent.email}</span>
              </p>
            </div>

            {inquirySent ? (
              <div className="rounded-xl bg-[#34483B] text-[#F4F0E6] p-5 space-y-2">
                <p className="font-display text-lg">Private Viewing Requested</p>
                <p className="text-xs text-[#F4F0E6]/80 leading-relaxed">
                  {property.agent.name} will respond within 4 hours with
                  available architectural walkthrough times and the full
                  property dossier.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInquiry} className="space-y-4">
                <h4 className="font-display text-lg text-[#292720]">
                  Request Private Viewing
                </h4>
                <Input label="Full Name" placeholder="Alexandra Sterling" required />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="alexandra@domain.com"
                  required
                />
                <Input label="Preferred Date" type="date" />
                <Textarea
                  label="Notes or Questions"
                  rows={3}
                  placeholder="Interested in architectural plans and private tour availability..."
                />
                <Button type="submit" variant="primary" className="w-full">
                  Schedule Private Tour
                </Button>
              </form>
            )}
          </div>
        </aside>
      </section>

      {/* Similar Residences */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 mt-24 pt-16 border-t border-[#D8C7AC]">
        <h2 className="font-display text-3xl text-[#292720] mb-8">
          Similar Architectural Residences
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {similar.map((item) => (
            <PropertyCard key={item.id} property={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
