"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Building2,
  MessageSquare,
  Users,
  Settings,
  ShieldCheck,
  Star,
  Plus,
  Trash2,
  Search,
  Check,
  ArrowUpRight,
  Compass,
  Image as ImageIcon,
  Upload,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { PROPERTIES, type Property, type ListingMode } from "@/data/properties";

type AdminTab = "overview" | "properties" | "photos" | "inquiries" | "users" | "settings";

interface AdminInquiry {
  id: string;
  client: string;
  email: string;
  property: string;
  date: string;
  channel: string;
  status: "Pending" | "Scheduled" | "Qualified" | "Closed";
}

const INITIAL_INQUIRIES: AdminInquiry[] = [
  {
    id: "inq-1",
    client: "Aarav Sharma",
    email: "aarav.sharma@domain.com",
    property: "Villa Solstice",
    date: "Dec 20, 2026",
    channel: "WhatsApp",
    status: "Scheduled",
  },
  {
    id: "inq-2",
    client: "Meera Nair",
    email: "meera.nair@domain.com",
    property: "Kuroki Forest Sanctuary",
    date: "Dec 19, 2026",
    channel: "Private Tour Form",
    status: "Qualified",
  },
  {
    id: "inq-3",
    client: "Julianne Mercer",
    email: "julianne@domain.com",
    property: "Terracotta Commons",
    date: "Dec 18, 2026",
    channel: "Advisory Desk",
    status: "Pending",
  },
  {
    id: "inq-4",
    client: "Vikram Reddy",
    email: "vikram.r@domain.com",
    property: "Domaine des Pins",
    date: "Dec 17, 2026",
    channel: "WhatsApp",
    status: "Closed",
  },
];

const INITIAL_USERS = [
  { name: "Clara Vance", email: "clara.vance@verdanestates.com", role: "Agent", status: "Active" },
  { name: "Julian Mercer", email: "julian.mercer@verdanestates.com", role: "Agent", status: "Active" },
  { name: "Henrik Lindqvist", email: "henrik.lindqvist@verdanestates.com", role: "Builder", status: "Verified" },
  { name: "Aarav Sharma", email: "aarav.sharma@domain.com", role: "Buyer", status: "Active" },
  { name: "Kamadhenu Admin", email: "fawhhh31@gmail.com", role: "Admin", status: "Superuser" },
];

export default function AdminPanelPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [properties, setProperties] = useState<Property[]>(PROPERTIES);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>(INITIAL_INQUIRIES);
  const [searchQuery, setSearchQuery] = useState("");
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [photoModalPropId, setPhotoModalPropId] = useState<string | null>(null);
  const [newPhotoUrl, setNewPhotoUrl] = useState("");

  // Add Property Form State
  const [newTitle, setNewTitle] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newCategory, setNewCategory] = useState("Architectural Villa");
  const [newMode, setNewMode] = useState<ListingMode>("buy");
  const [newBeds, setNewBeds] = useState("4");
  const [newBaths, setNewBaths] = useState("4");
  const [newArea, setNewArea] = useState("4200");

  // Settings State
  const [brandName, setBrandName] = useState("Kamadhenu Green City");
  const [whatsappNum, setWhatsappNum] = useState("917330733964");
  const [youtubeUrl, setYoutubeUrl] = useState(
    "https://www.youtube.com/live/gCvXlQPK6Bo?si=DpJVNWrMZRvktM-w"
  );
  const [settingsSaved, setSettingsSaved] = useState(false);

  const toggleVerified = (id: string) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, verified: !p.verified } : p))
    );
  };

  const toggleFeatured = (id: string) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p))
    );
  };

  const deleteProperty = (id: string) => {
    setProperties((prev) => prev.filter((p) => p.id !== id));
  };

  const deletePropertyPhoto = (propId: string, photoIndex: number) => {
    setProperties((prev) =>
      prev.map((p) => {
        if (p.id !== propId) return p;
        const updatedGallery = p.gallery.filter((_, idx) => idx !== photoIndex);
        return {
          ...p,
          gallery: updatedGallery,
          image: updatedGallery[0] || "/images/hero-villa.jpg",
        };
      })
    );
  };

  const addPropertyPhotoByUrl = (propId: string, url: string) => {
    const cleanUrl = url.trim();
    if (!cleanUrl) return;
    setProperties((prev) =>
      prev.map((p) => {
        if (p.id !== propId) return p;
        const updatedGallery = [...p.gallery, cleanUrl];
        return {
          ...p,
          gallery: updatedGallery,
          image: p.gallery.length === 0 ? cleanUrl : p.image,
        };
      })
    );
    setNewPhotoUrl("");
  };

  const handlePhotoUpload = (
    propId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          addPropertyPhotoByUrl(propId, reader.result);
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const handleAddProperty = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(newPrice.replace(/[^0-9]/g, "")) || 4500000;
    const slug =
      newTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") +
      "-" +
      Date.now().toString().slice(-4);

    const created: Property = {
      id: `prop-${Date.now()}`,
      slug,
      title: newTitle,
      subtitle: "Newly Curated Kamadhenu Green City Residence",
      location: newLocation,
      region: "Curated Estate",
      country: "India",
      mode: newMode,
      category: newCategory,
      collection: "exceptional-residences",
      price: numericPrice,
      priceFormatted: `$${numericPrice.toLocaleString()}`,
      bedrooms: Number(newBeds) || 4,
      bathrooms: Number(newBaths) || 4,
      areaSqFt: Number(newArea) || 4200,
      lotSize: "1.5 Acres",
      yearBuilt: 2026,
      architect: "Kamadhenu Design Studio",
      featured: true,
      verified: true,
      image: "/images/hero-villa.jpg",
      gallery: ["/images/hero-villa.jpg", "/images/courtyard-residence.jpg"],
      description:
        "Added directly from the Kamadhenu Green City Admin Panel with verified architectural credentials.",
      editorialQuote: "Thoughtful architecture in harmony with nature.",
      amenities: ["Landscaped Courtyard", "Solar Integration", "Natural Stone"],
      sustainability: ["Rainwater Harvesting", "Passive Cooling"],
      coordinates: { lat: 17.385, lng: 78.4867 },
      floorPlan: [
        { level: "Ground Level", rooms: "Living Pavilion, Kitchen, Garden", area: "2,600 sq ft" },
      ],
      agent: {
        name: "Kamadhenu Advisory",
        title: "Senior Partner",
        email: "advisory@kamadhenugreencity.com",
        phone: "+91 73307 33964",
        languages: "English, Hindi, Telugu",
      },
    };

    setProperties((prev) => [created, ...prev]);
    setNewTitle("");
    setNewLocation("");
    setNewPrice("");
    setAddModalOpen(false);
  };

  const updateInquiryStatus = (id: string, status: AdminInquiry["status"]) => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
    );
  };

  const filteredProperties = properties.filter((p) =>
    `${p.title} ${p.location} ${p.category}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const verifiedCount = properties.filter((p) => p.verified).length;
  const featuredCount = properties.filter((p) => p.featured).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F0E6] text-[#292720]">
      <Navbar />

      <main className="flex-1 pt-24 pb-20 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#D8C7AC]">
          <div>
            <p className="text-xs font-sans tracking-[0.2em] text-[#B87559] uppercase mb-1.5">
              Administrative Control &middot; fawhhh31@gmail.com
            </p>
            <h1 className="font-display text-3xl sm:text-4xl text-[#292720] font-normal">
              Kamadhenu Green City Admin Panel
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              href="/"
            >
              View Live Site
              <ArrowUpRight className="w-4 h-4" />
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setAddModalOpen(true)}
            >
              <Plus className="w-4 h-4" />
              Add Property
            </Button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Deep Forest Moss Sidebar */}
          <aside className="lg:col-span-3 rounded-2xl bg-[#34483B] text-[#F4F0E6] p-5 space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-[#F4F0E6]/15">
              <Compass className="w-5 h-5 text-[#B69A68]" />
              <span className="text-xs font-sans tracking-[0.16em] uppercase text-[#D8C7AC]">
                Admin Modules
              </span>
            </div>

            <nav className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
              {(
                [
                  { id: "overview", label: "Overview", icon: LayoutDashboard },
                  { id: "properties", label: "Properties", icon: Building2 },
                  { id: "photos", label: "Photos & Media", icon: ImageIcon },
                  { id: "inquiries", label: "Inquiries", icon: MessageSquare },
                  { id: "users", label: "Users & Roles", icon: Users },
                  { id: "settings", label: "Site Settings", icon: Settings },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-sans font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? "bg-[#495744] text-[#F4F0E6] border border-[#B69A68]/45"
                        : "text-[#F4F0E6]/75 hover:bg-[#495744]/50 hover:text-[#F4F0E6]"
                    }`}
                  >
                    <Icon className="w-4 h-4 text-[#B69A68] shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Admin Workspace */}
          <div className="lg:col-span-9 space-y-8">
            {/* OVERVIEW TAB */}
            {activeTab === "overview" && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  <div className="rounded-2xl bg-[#E6DCCB]/75 border border-[#D8C7AC] p-5">
                    <p className="text-xs text-[#495744]">Total Listings</p>
                    <p className="font-display text-3xl text-[#292720] mt-2">
                      {properties.length}
                    </p>
                    <p className="text-xs text-[#34483B] mt-1">Active in portfolio</p>
                  </div>
                  <div className="rounded-2xl bg-[#E6DCCB]/75 border border-[#D8C7AC] p-5">
                    <p className="text-xs text-[#495744]">Verified Estates</p>
                    <p className="font-display text-3xl text-[#292720] mt-2">
                      {verifiedCount}
                    </p>
                    <p className="text-xs text-[#34483B] mt-1">Architecturally audited</p>
                  </div>
                  <div className="rounded-2xl bg-[#E6DCCB]/75 border border-[#D8C7AC] p-5">
                    <p className="text-xs text-[#495744]">Featured Slots</p>
                    <p className="font-display text-3xl text-[#292720] mt-2">
                      {featuredCount}
                    </p>
                    <p className="text-xs text-[#B87559] mt-1">Homepage spotlight</p>
                  </div>
                  <div className="rounded-2xl bg-[#E6DCCB]/75 border border-[#D8C7AC] p-5">
                    <p className="text-xs text-[#495744]">Open Inquiries</p>
                    <p className="font-display text-3xl text-[#292720] mt-2">
                      {inquiries.filter((i) => i.status !== "Closed").length}
                    </p>
                    <p className="text-xs text-[#34483B] mt-1">WhatsApp &amp; Direct</p>
                  </div>
                </div>

                {/* Quick Moderation Preview */}
                <div className="rounded-2xl bg-[#FAF7F0] border border-[#D8C7AC] overflow-hidden">
                  <div className="px-6 py-5 border-b border-[#D8C7AC] flex items-center justify-between">
                    <h2 className="font-display text-2xl text-[#292720]">
                      Recent Client Inquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab("inquiries")}
                      className="text-xs font-medium text-[#34483B] hover:text-[#B87559] cursor-pointer"
                    >
                      Manage All &rarr;
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#D8C7AC]/70 bg-[#E6DCCB]/40 text-xs font-medium text-[#495744]">
                          <th className="py-3 px-6">Client</th>
                          <th className="py-3 px-6">Residence</th>
                          <th className="py-3 px-6">Channel</th>
                          <th className="py-3 px-6 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#D8C7AC]/60 text-sm">
                        {inquiries.map((inq) => (
                          <tr key={inq.id}>
                            <td className="py-3.5 px-6 font-medium">{inq.client}</td>
                            <td className="py-3.5 px-6 text-[#292720]/75">{inq.property}</td>
                            <td className="py-3.5 px-6 text-[#495744]">{inq.channel}</td>
                            <td className="py-3.5 px-6 text-right">
                              <Badge tone={inq.status === "Scheduled" ? "forest" : "sandstone"}>
                                {inq.status}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}

            {/* PROPERTIES TAB */}
            {activeTab === "properties" && (
              <div className="rounded-2xl bg-[#FAF7F0] border border-[#D8C7AC] overflow-hidden">
                <div className="p-6 border-b border-[#D8C7AC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h2 className="font-display text-2xl text-[#292720]">
                    Property Inventory ({filteredProperties.length})
                  </h2>
                  <div className="relative flex items-center rounded-xl bg-[#F4F0E6] border border-[#D8C7AC] px-3.5 h-10 w-full sm:w-72">
                    <Search className="w-4 h-4 text-[#495744] mr-2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter residences..."
                      className="w-full bg-transparent text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#D8C7AC]/70 bg-[#E6DCCB]/40 text-xs font-medium text-[#495744]">
                        <th className="py-3.5 px-6">Residence</th>
                        <th className="py-3.5 px-6">Price</th>
                        <th className="py-3.5 px-6">Verified</th>
                        <th className="py-3.5 px-6">Featured</th>
                        <th className="py-3.5 px-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D8C7AC]/60 text-sm">
                      {filteredProperties.map((p) => (
                        <tr key={p.id} className="hover:bg-[#E6DCCB]/25">
                          <td className="py-4 px-6">
                            <Link
                              href={`/properties/${p.slug}`}
                              className="font-medium text-[#292720] hover:text-[#34483B]"
                            >
                              {p.title}
                            </Link>
                            <p className="text-xs text-[#495744]">{p.location}</p>
                          </td>
                          <td className="py-4 px-6 font-data font-medium text-[#34483B]">
                            {p.priceFormatted}
                          </td>
                          <td className="py-4 px-6">
                            <button
                              type="button"
                              onClick={() => toggleVerified(p.id)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                                p.verified
                                  ? "bg-[#34483B] text-[#F4F0E6] border-[#34483B]"
                                  : "bg-[#F4F0E6] text-[#495744] border-[#D8C7AC]"
                              }`}
                            >
                              <ShieldCheck className="w-3.5 h-3.5" />
                              {p.verified ? "Verified" : "Unverified"}
                            </button>
                          </td>
                          <td className="py-4 px-6">
                            <button
                              type="button"
                              onClick={() => toggleFeatured(p.id)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                                p.featured
                                  ? "bg-[#B87559] text-[#F4F0E6] border-[#B87559]"
                                  : "bg-[#F4F0E6] text-[#495744] border-[#D8C7AC]"
                              }`}
                            >
                              <Star className="w-3.5 h-3.5" />
                              {p.featured ? "Featured" : "Standard"}
                            </button>
                          </td>
                          <td className="py-4 px-6 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setPhotoModalPropId(p.id)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#E6DCCB]/70 text-[#292720] hover:bg-[#D8C7AC] transition-colors cursor-pointer"
                              >
                                <ImageIcon className="w-3.5 h-3.5 text-[#34483B]" />
                                Photos ({p.gallery.length})
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteProperty(p.id)}
                                aria-label={`Delete ${p.title}`}
                                className="p-2 rounded-lg text-[#495744] hover:text-[#B87559] hover:bg-[#E6DCCB]/60 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* PHOTOS & MEDIA TAB */}
            {activeTab === "photos" && (
              <div className="space-y-6">
                <div className="rounded-2xl bg-[#FAF7F0] border border-[#D8C7AC] p-6">
                  <h2 className="font-display text-2xl text-[#292720]">
                    Residence Photos &amp; Gallery Manager
                  </h2>
                  <p className="text-sm text-[#495744] mt-1">
                    Delete original pictures or upload and add new photographs for any residence.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {properties.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-2xl bg-[#FAF7F0] border border-[#D8C7AC] p-6 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h3 className="font-display text-xl text-[#292720]">
                            {p.title}
                          </h3>
                          <p className="text-xs text-[#495744]">
                            {p.location} &middot; {p.gallery.length} photos
                          </p>
                        </div>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => setPhotoModalPropId(p.id)}
                        >
                          <Plus className="w-4 h-4" />
                          Add / Edit Photos
                        </Button>
                      </div>

                      {p.gallery.length === 0 ? (
                        <p className="text-xs text-[#B87559] italic">
                          All original photos deleted. Click &ldquo;Add / Edit Photos&rdquo; to upload new pictures.
                        </p>
                      ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {p.gallery.map((imgUrl, idx) => (
                            <div
                              key={imgUrl + idx}
                              className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-[#D8C7AC] bg-[#E6DCCB]"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={imgUrl}
                                alt={`${p.title} photo ${idx + 1}`}
                                className="w-full h-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => deletePropertyPhoto(p.id, idx)}
                                aria-label={`Delete photo ${idx + 1}`}
                                className="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-[#292720]/80 hover:bg-[#B87559] text-[#F4F0E6] text-[11px] font-medium flex items-center gap-1 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                                Delete
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* INQUIRIES TAB */}
            {activeTab === "inquiries" && (
              <div className="rounded-2xl bg-[#FAF7F0] border border-[#D8C7AC] overflow-hidden">
                <div className="px-6 py-5 border-b border-[#D8C7AC]">
                  <h2 className="font-display text-2xl text-[#292720]">
                    Inquiries &amp; Viewing Requests
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#D8C7AC]/70 bg-[#E6DCCB]/40 text-xs font-medium text-[#495744]">
                        <th className="py-3.5 px-6">Client</th>
                        <th className="py-3.5 px-6">Residence</th>
                        <th className="py-3.5 px-6">Date</th>
                        <th className="py-3.5 px-6">Channel</th>
                        <th className="py-3.5 px-6 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D8C7AC]/60 text-sm">
                      {inquiries.map((inq) => (
                        <tr key={inq.id}>
                          <td className="py-4 px-6">
                            <p className="font-medium text-[#292720]">{inq.client}</p>
                            <p className="text-xs text-[#495744]">{inq.email}</p>
                          </td>
                          <td className="py-4 px-6">{inq.property}</td>
                          <td className="py-4 px-6 text-[#495744]">{inq.date}</td>
                          <td className="py-4 px-6">{inq.channel}</td>
                          <td className="py-4 px-6 text-right">
                            <select
                              value={inq.status}
                              onChange={(e) =>
                                updateInquiryStatus(
                                  inq.id,
                                  e.target.value as AdminInquiry["status"]
                                )
                              }
                              aria-label={`Status for ${inq.client}`}
                              className="h-9 rounded-lg bg-[#F4F0E6] border border-[#D8C7AC] px-3 text-xs font-medium text-[#292720] cursor-pointer"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Scheduled">Scheduled</option>
                              <option value="Qualified">Qualified</option>
                              <option value="Closed">Closed</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* USERS TAB */}
            {activeTab === "users" && (
              <div className="rounded-2xl bg-[#FAF7F0] border border-[#D8C7AC] overflow-hidden">
                <div className="px-6 py-5 border-b border-[#D8C7AC]">
                  <h2 className="font-display text-2xl text-[#292720]">
                    Members, Advisors &amp; Builders
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#D8C7AC]/70 bg-[#E6DCCB]/40 text-xs font-medium text-[#495744]">
                        <th className="py-3.5 px-6">Name</th>
                        <th className="py-3.5 px-6">Email</th>
                        <th className="py-3.5 px-6">Role</th>
                        <th className="py-3.5 px-6 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D8C7AC]/60 text-sm">
                      {INITIAL_USERS.map((u) => (
                        <tr key={u.email}>
                          <td className="py-4 px-6 font-medium text-[#292720]">{u.name}</td>
                          <td className="py-4 px-6 text-[#495744]">{u.email}</td>
                          <td className="py-4 px-6">
                            <Badge tone="sandstone">{u.role}</Badge>
                          </td>
                          <td className="py-4 px-6 text-right">
                            <Badge tone="sage">{u.status}</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* SETTINGS TAB */}
            {activeTab === "settings" && (
              <div className="rounded-2xl bg-[#FAF7F0] border border-[#D8C7AC] p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-display text-2xl text-[#292720]">
                    Site &amp; Channel Configuration
                  </h2>
                  <p className="text-sm text-[#495744] mt-1">
                    Manage brand identity, WhatsApp concierge number, and live stream links.
                  </p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSettingsSaved(true);
                    setTimeout(() => setSettingsSaved(false), 3000);
                  }}
                  className="space-y-4 max-w-xl"
                >
                  <Input
                    label="Brand Name"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                  />
                  <Input
                    label="WhatsApp Number (with country code)"
                    value={whatsappNum}
                    onChange={(e) => setWhatsappNum(e.target.value)}
                  />
                  <Input
                    label="YouTube Live Showcase URL"
                    value={youtubeUrl}
                    onChange={(e) => setYoutubeUrl(e.target.value)}
                  />
                  <Textarea
                    label="Editorial Philosophy Banner"
                    rows={3}
                    defaultValue="Discover thoughtfully selected residences, exceptional architecture and properties that inspire a better way of living."
                  />

                  <div className="flex items-center gap-4 pt-2">
                    <Button type="submit" variant="primary">
                      Save Configuration
                    </Button>
                    {settingsSaved && (
                      <span className="inline-flex items-center gap-1.5 text-sm text-[#34483B] font-medium">
                        <Check className="w-4 h-4" />
                        Configuration saved
                      </span>
                    )}
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Add Property Modal */}
      <Dialog
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Add New Architectural Residence"
        subtitle="Publish a verified residence directly to the Kamadhenu Green City portfolio."
      >
        <form onSubmit={handleAddProperty} className="space-y-4">
          <Input
            label="Property Title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Kamadhenu Courtyard Villa"
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Location"
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              placeholder="Hyderabad, India"
              required
            />
            <Input
              label="Price (USD)"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              placeholder="4500000"
              required
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Mode"
              value={newMode}
              onChange={(e) => setNewMode(e.target.value as ListingMode)}
            >
              <option value="buy">Buy</option>
              <option value="rent">Rent</option>
              <option value="commercial">Commercial</option>
            </Select>
            <Select
              label="Category"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            >
              <option value="Architectural Villa">Architectural Villa</option>
              <option value="Forest Sanctuary">Forest Sanctuary</option>
              <option value="Urban Penthouse">Urban Penthouse</option>
              <option value="Courtyard Residence">Courtyard Residence</option>
              <option value="Coastal Estate">Coastal Estate</option>
            </Select>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Input
              label="Beds"
              type="number"
              value={newBeds}
              onChange={(e) => setNewBeds(e.target.value)}
            />
            <Input
              label="Baths"
              type="number"
              value={newBaths}
              onChange={(e) => setNewBaths(e.target.value)}
            />
            <Input
              label="Area (sq ft)"
              type="number"
              value={newArea}
              onChange={(e) => setNewArea(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setAddModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Publish Residence
            </Button>
          </div>
        </form>
      </Dialog>

      {/* Manage Residence Photos Modal */}
      {(() => {
        const selectedProp = properties.find((p) => p.id === photoModalPropId);
        if (!selectedProp) return null;

        return (
          <Dialog
            open={Boolean(selectedProp)}
            onClose={() => setPhotoModalPropId(null)}
            title={`Manage Photos — ${selectedProp.title}`}
            subtitle="Delete original pictures or add new images from your device or URL."
          >
            <div className="space-y-5">
              {/* Current / Original Photos */}
              <div>
                <p className="text-xs font-medium text-[#495744] mb-2.5">
                  Current Gallery ({selectedProp.gallery.length})
                </p>
                {selectedProp.gallery.length === 0 ? (
                  <div className="rounded-xl bg-[#E6DCCB]/40 border border-[#D8C7AC] p-6 text-center text-xs text-[#495744]">
                    No photos remaining. Upload or add a new picture below.
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-60 overflow-y-auto pr-1">
                    {selectedProp.gallery.map((imgUrl, idx) => (
                      <div
                        key={imgUrl + idx}
                        className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#D8C7AC] bg-[#E6DCCB]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imgUrl}
                          alt={`${selectedProp.title} ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => deletePropertyPhoto(selectedProp.id, idx)}
                          className="absolute top-1.5 right-1.5 px-2 py-1 rounded-full bg-[#292720]/85 hover:bg-[#B87559] text-[#F4F0E6] text-[11px] font-medium flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Upload New Picture from Device */}
              <div className="pt-3 border-t border-[#D8C7AC] space-y-3">
                <p className="text-xs font-medium text-[#495744]">
                  Add New Pictures
                </p>
                <label className="flex items-center justify-center gap-2 w-full h-11 rounded-full bg-[#34483B] hover:bg-[#495744] text-[#F4F0E6] text-sm font-medium cursor-pointer transition-colors">
                  <Upload className="w-4 h-4" />
                  <span>Upload New Pic from Device</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => handlePhotoUpload(selectedProp.id, e)}
                    className="hidden"
                  />
                </label>

                {/* Or Add by URL */}
                <div className="flex gap-2 items-end">
                  <Input
                    label="Or Paste Image URL"
                    value={newPhotoUrl}
                    onChange={(e) => setNewPhotoUrl(e.target.value)}
                    placeholder="https://... or /images/hero-villa.jpg"
                  />
                  <Button
                    type="button"
                    variant="terracotta"
                    onClick={() =>
                      addPropertyPhotoByUrl(selectedProp.id, newPhotoUrl)
                    }
                  >
                    <Plus className="w-4 h-4" />
                    Add Pic
                  </Button>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setPhotoModalPropId(null)}
                >
                  Done
                </Button>
              </div>
            </div>
          </Dialog>
        );
      })()}

      <Footer />
    </div>
  );
}
