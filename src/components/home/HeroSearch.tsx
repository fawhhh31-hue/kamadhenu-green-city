"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Home, Wallet } from "lucide-react";
import type { ListingMode } from "@/data/properties";

export function HeroSearch() {
  const router = useRouter();
  const [mode, setMode] = useState<ListingMode>("buy");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [budget, setBudget] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("mode", mode);
    if (location.trim()) params.set("location", location.trim());
    if (propertyType) params.set("type", propertyType);
    if (budget) params.set("budget", budget);
    router.push(`/properties?${params.toString()}`);
  };

  return (
    <div className="w-full max-w-5xl rounded-2xl bg-[#292720]/50 backdrop-blur-md border border-[#F4F0E6]/20 p-3 sm:p-4 shadow-[0_24px_60px_-15px_rgba(20,18,14,0.55)]">
      {/* Mode Tabs */}
      <div className="flex items-center gap-1.5 mb-3 px-1">
        {(
          [
            { id: "buy", label: "Buy" },
            { id: "rent", label: "Rent" },
            { id: "commercial", label: "Commercial" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-sans font-medium transition-all duration-200 cursor-pointer ${
              mode === tab.id
                ? "bg-[#34483B] text-[#F4F0E6] border border-[#B69A68]/45"
                : "text-[#F4F0E6]/80 hover:bg-[#F4F0E6]/10 hover:text-[#F4F0E6]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Filter Fields */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center"
      >
        <div className="md:col-span-4 relative flex items-center rounded-xl bg-[#292720]/45 border border-[#F4F0E6]/18 px-3.5 h-12 focus-within:border-[#B69A68]/70 transition-colors">
          <MapPin className="w-4 h-4 text-[#D8C7AC] shrink-0 mr-2.5" />
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location (Montecito, Big Sur, London...)"
            aria-label="Search location"
            className="w-full bg-transparent text-sm text-[#F4F0E6] placeholder:text-[#F4F0E6]/55 focus:outline-none"
          />
        </div>

        <div className="md:col-span-3 relative flex items-center rounded-xl bg-[#292720]/45 border border-[#F4F0E6]/18 px-3.5 h-12 focus-within:border-[#B69A68]/70 transition-colors">
          <Home className="w-4 h-4 text-[#D8C7AC] shrink-0 mr-2.5" />
          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            aria-label="Property Type"
            className="w-full bg-transparent text-sm text-[#F4F0E6] focus:outline-none cursor-pointer"
          >
            <option value="" className="bg-[#292720] text-[#F4F0E6]">All Property Types</option>
            <option value="Architectural Villa" className="bg-[#292720] text-[#F4F0E6]">Architectural Villa</option>
            <option value="Forest Sanctuary" className="bg-[#292720] text-[#F4F0E6]">Forest Sanctuary</option>
            <option value="Urban Penthouse" className="bg-[#292720] text-[#F4F0E6]">Urban Penthouse</option>
            <option value="Courtyard Residence" className="bg-[#292720] text-[#F4F0E6]">Courtyard Residence</option>
            <option value="Coastal Estate" className="bg-[#292720] text-[#F4F0E6]">Coastal Estate</option>
            <option value="Architectural Commercial" className="bg-[#292720] text-[#F4F0E6]">Architectural Commercial</option>
          </select>
        </div>

        <div className="md:col-span-3 relative flex items-center rounded-xl bg-[#292720]/45 border border-[#F4F0E6]/18 px-3.5 h-12 focus-within:border-[#B69A68]/70 transition-colors">
          <Wallet className="w-4 h-4 text-[#D8C7AC] shrink-0 mr-2.5" />
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            aria-label="Budget"
            className="w-full bg-transparent text-sm text-[#F4F0E6] focus:outline-none cursor-pointer"
          >
            <option value="" className="bg-[#292720] text-[#F4F0E6]">Any Budget</option>
            <option value="under-6m" className="bg-[#292720] text-[#F4F0E6]">Up to $6,000,000</option>
            <option value="6m-10m" className="bg-[#292720] text-[#F4F0E6]">$6,000,000 – $10,000,000</option>
            <option value="over-10m" className="bg-[#292720] text-[#F4F0E6]">$10,000,000+</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-[#B87559] hover:bg-[#a36348] text-[#F4F0E6] font-sans font-medium text-sm flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer shadow-sm"
          >
            <Search className="w-4 h-4" />
            <span>Search</span>
          </button>
        </div>
      </form>
    </div>
  );
}
