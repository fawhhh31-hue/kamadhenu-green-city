"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, MapPin, BedDouble, Bath, Maximize2, ShieldCheck, ArrowUpRight } from "lucide-react";
import type { Property } from "@/data/properties";
import { Badge } from "@/components/ui/Badge";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const [saved, setSaved] = useState(false);

  return (
    <article className="group flex flex-col rounded-2xl bg-[#E6DCCB]/55 border border-[#D8C7AC] overflow-hidden transition-all duration-500 hover:bg-[#E6DCCB]/85 hover:border-[#B69A68]/60 hover:shadow-[0_18px_40px_-18px_rgba(41,39,32,0.18)]">
      {/* Image Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#D8C7AC]">
        <Link href={`/properties/${property.slug}`} className="block w-full h-full">
          <Image
            src={property.image}
            alt={`${property.title} — ${property.subtitle}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#292720]/45 via-transparent to-[#292720]/15 opacity-80 transition-opacity duration-300 group-hover:opacity-65" />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-start justify-between gap-2 pointer-events-none">
          <div className="flex flex-wrap gap-2 pointer-events-auto">
            {property.featured && <Badge tone="terracotta">Featured</Badge>}
            {property.verified && (
              <Badge tone="ivory">
                <ShieldCheck className="w-3.5 h-3.5 text-[#34483B]" />
                Verified
              </Badge>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setSaved((prev) => !prev);
            }}
            aria-label={saved ? "Remove from saved" : "Save residence"}
            className={`pointer-events-auto h-9 w-9 rounded-full flex items-center justify-center border transition-all duration-200 cursor-pointer ${
              saved
                ? "bg-[#B87559] border-[#B87559] text-[#F4F0E6]"
                : "bg-[#F4F0E6]/90 border-[#D8C7AC] text-[#292720] hover:bg-[#F4F0E6]"
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
          </button>
        </div>

        {/* Category Pill Bottom Left */}
        <div className="absolute bottom-4 left-4 pointer-events-none">
          <span className="inline-block px-3 py-1 rounded-full bg-[#292720]/70 backdrop-blur-sm text-[#F4F0E6] text-xs font-sans tracking-wide">
            {property.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-1.5 text-xs font-sans text-[#495744] mb-2">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-[#B87559]" />
          <span>{property.location}</span>
        </div>

        <div className="flex items-baseline justify-between gap-3 mb-2">
          <Link href={`/properties/${property.slug}`} className="group/title">
            <h3 className="font-display text-2xl text-[#292720] leading-snug group-hover/title:text-[#34483B] transition-colors">
              {property.title}
            </h3>
          </Link>
          <p className="font-display text-lg font-medium text-[#34483B] shrink-0 tabular-nums">
            {property.priceFormatted}
            {property.priceUnit && (
              <span className="text-xs font-sans font-normal text-[#495744]">
                {property.priceUnit}
              </span>
            )}
          </p>
        </div>

        <p className="font-serif italic text-base text-[#292720]/75 line-clamp-2 mb-5">
          {property.subtitle}
        </p>

        {/* Specifications */}
        <div className="mt-auto pt-4 border-t border-[#D8C7AC]/80 flex items-center justify-between gap-4 text-xs font-sans text-[#292720]/80">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5" title="Bedrooms">
              <BedDouble className="w-3.5 h-3.5 text-[#495744]" />
              {property.bedrooms} Beds
            </span>
            <span className="inline-flex items-center gap-1.5" title="Bathrooms">
              <Bath className="w-3.5 h-3.5 text-[#495744]" />
              {property.bathrooms} Baths
            </span>
            <span className="inline-flex items-center gap-1.5" title="Interior Area">
              <Maximize2 className="w-3.5 h-3.5 text-[#495744]" />
              {property.areaSqFt.toLocaleString()} sq ft
            </span>
          </div>

          <Link
            href={`/properties/${property.slug}`}
            className="inline-flex items-center gap-1 font-medium text-[#34483B] hover:text-[#B87559] transition-colors shrink-0"
          >
            View
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
