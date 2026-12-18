"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PropertyCard } from "@/components/property/PropertyCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PROPERTIES, type ListingMode, type PropertyCollection } from "@/data/properties";

function PropertiesSearchContent() {
  const searchParams = useSearchParams();

  const [mode, setMode] = useState<ListingMode | "all">(
    (searchParams.get("mode") as ListingMode) || "all"
  );
  const [collection, setCollection] = useState<PropertyCollection | "all">(
    (searchParams.get("collection") as PropertyCollection) || "all"
  );
  const [locationQuery, setLocationQuery] = useState(
    searchParams.get("location") || ""
  );
  const [propertyType, setPropertyType] = useState(
    searchParams.get("type") || ""
  );
  const [budget, setBudget] = useState(searchParams.get("budget") || "");
  const [minBeds, setMinBeds] = useState<number>(0);

  const filtered = useMemo(() => {
    return PROPERTIES.filter((p) => {
      if (mode !== "all" && p.mode !== mode) return false;
      if (collection !== "all" && p.collection !== collection) return false;
      if (
        locationQuery.trim() &&
        !`${p.location} ${p.region} ${p.country} ${p.title}`
          .toLowerCase()
          .includes(locationQuery.toLowerCase())
      ) {
        return false;
      }
      if (propertyType && p.category !== propertyType) return false;
      if (minBeds > 0 && p.bedrooms < minBeds) return false;
      if (budget === "under-6m" && p.price > 6000000) return false;
      if (budget === "6m-10m" && (p.price < 6000000 || p.price > 10000000))
        return false;
      if (budget === "over-10m" && p.price < 10000000) return false;
      return true;
    });
  }, [mode, collection, locationQuery, propertyType, budget, minBeds]);

  const resetFilters = () => {
    setMode("all");
    setCollection("all");
    setLocationQuery("");
    setPropertyType("");
    setBudget("");
    setMinBeds(0);
  };

  return (
    <main className="flex-1 pt-28 pb-24">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-10 border-b border-[#D8C7AC]">
        <p className="text-xs font-sans tracking-[0.2em] text-[#495744] uppercase mb-3">
          Curated Portfolio
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-4xl sm:text-5xl text-[#292720] font-normal">
              Architectural Residences
            </h1>
            <p className="mt-3 text-base text-[#292720]/70 max-w-2xl">
              Explore verified villas, woodland sanctuaries, urban penthouses,
              and sustainable architectural developments.
            </p>
          </div>
          <Badge tone="sandstone" className="self-start md:self-auto">
            {filtered.length} {filtered.length === 1 ? "Residence" : "Residences"} Available
          </Badge>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 rounded-2xl bg-[#E6DCCB]/65 border border-[#D8C7AC] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "all", label: "All Modes" },
                  { id: "buy", label: "Buy" },
                  { id: "rent", label: "Rent" },
                  { id: "commercial", label: "Commercial" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMode(item.id)}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-sans font-medium transition-colors cursor-pointer ${
                    mode === item.id
                      ? "bg-[#34483B] text-[#F4F0E6]"
                      : "bg-[#F4F0E6]/80 text-[#292720]/80 hover:bg-[#F4F0E6]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-[#495744] hover:text-[#B87559] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="relative flex items-center rounded-xl bg-[#FAF7F0] border border-[#D8C7AC] px-3.5 h-11">
              <Search className="w-4 h-4 text-[#495744] mr-2 shrink-0" />
              <input
                type="text"
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
                placeholder="City, region, or title..."
                aria-label="Filter by location or title"
                className="w-full bg-transparent text-sm text-[#292720] placeholder:text-[#292720]/45 focus:outline-none"
              />
            </div>

            <select
              value={collection}
              onChange={(e) =>
                setCollection(e.target.value as PropertyCollection | "all")
              }
              aria-label="Collection"
              className="h-11 rounded-xl bg-[#FAF7F0] border border-[#D8C7AC] px-3.5 text-sm text-[#292720] focus:outline-none cursor-pointer"
            >
              <option value="all">All Collections</option>
              <option value="exceptional-residences">Exceptional Residences</option>
              <option value="nature-surrounded">Homes Surrounded by Nature</option>
              <option value="modern-urban">Modern Urban Living</option>
              <option value="investment">Investment Opportunities</option>
            </select>

            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              aria-label="Property Category"
              className="h-11 rounded-xl bg-[#FAF7F0] border border-[#D8C7AC] px-3.5 text-sm text-[#292720] focus:outline-none cursor-pointer"
            >
              <option value="">All Property Types</option>
              <option value="Architectural Villa">Architectural Villa</option>
              <option value="Forest Sanctuary">Forest Sanctuary</option>
              <option value="Urban Penthouse">Urban Penthouse</option>
              <option value="Courtyard Residence">Courtyard Residence</option>
              <option value="Coastal Estate">Coastal Estate</option>
              <option value="Architectural Commercial">Architectural Commercial</option>
            </select>

            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              aria-label="Budget Range"
              className="h-11 rounded-xl bg-[#FAF7F0] border border-[#D8C7AC] px-3.5 text-sm text-[#292720] focus:outline-none cursor-pointer"
            >
              <option value="">Any Budget</option>
              <option value="under-6m">Up to $6,000,000</option>
              <option value="6m-10m">$6,000,000 – $10,000,000</option>
              <option value="over-10m">$10,000,000+</option>
            </select>

            <select
              value={minBeds}
              onChange={(e) => setMinBeds(Number(e.target.value))}
              aria-label="Minimum Bedrooms"
              className="h-11 rounded-xl bg-[#FAF7F0] border border-[#D8C7AC] px-3.5 text-sm text-[#292720] focus:outline-none cursor-pointer"
            >
              <option value={0}>Any Bedrooms</option>
              <option value={3}>3+ Bedrooms</option>
              <option value={4}>4+ Bedrooms</option>
              <option value={5}>5+ Bedrooms</option>
            </select>
          </div>
        </div>
      </section>

      {/* Results Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-12">
        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-[#E6DCCB]/50 border border-[#D8C7AC] p-12 text-center max-w-xl mx-auto">
            <SlidersHorizontal className="w-8 h-8 text-[#495744] mx-auto mb-4 stroke-[1.5]" />
            <h2 className="font-display text-2xl text-[#292720]">
              No matching residences found
            </h2>
            <p className="mt-2 text-sm text-[#292720]/70">
              Try broadening your location, collection, or budget criteria to
              view more curated estates.
            </p>
            <Button onClick={resetFilters} variant="primary" className="mt-6">
              Show All Residences
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default function PropertiesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F0E6] text-[#292720]">
      <Navbar />
      <Suspense
        fallback={
          <div className="flex-1 pt-36 text-center text-sm text-[#495744]">
            Loading curated residences...
          </div>
        }
      >
        <PropertiesSearchContent />
      </Suspense>
      <Footer />
    </div>
  );
}
