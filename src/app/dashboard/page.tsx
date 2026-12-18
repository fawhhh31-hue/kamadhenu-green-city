"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Compass,
  Home,
  Building2,
  Briefcase,
  ShieldCheck,
  Users,
  Plus,
  Calendar,
  TrendingUp,
  Eye,
  Heart,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { PROPERTIES } from "@/data/properties";

type DashboardRole = "customer" | "owner" | "agent" | "builder" | "admin";

const ROLE_META: Record<
  DashboardRole,
  {
    label: string;
    title: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
    metrics: { label: string; value: string; delta: string }[];
    chartLabel: string;
    chartValues: number[];
    tableTitle: string;
    rows: { col1: string; col2: string; col3: string; status: string }[];
  }
> = {
  customer: {
    label: "Buyer",
    title: "Private Collector Dossier",
    subtitle: "Saved residences, scheduled architectural walkthroughs, and acquisition notes.",
    icon: Heart,
    metrics: [
      { label: "Saved Residences", value: "4", delta: "2 new price updates" },
      { label: "Scheduled Tours", value: "2", delta: "Next: Dec 22, Montecito" },
      { label: "Active Dossiers", value: "3", delta: "Verified floor plans" },
      { label: "Concierge Score", value: "98%", delta: "Priority access active" },
    ],
    chartLabel: "Shortlisted Portfolio Valuation ($M)",
    chartValues: [5.4, 5.8, 6.4, 6.4, 8.95, 9.2],
    tableTitle: "Upcoming Private Viewings",
    rows: [
      { col1: "Villa Solstice", col2: "Montecito, CA", col3: "Dec 22, 10:30 AM", status: "Confirmed" },
      { col1: "Kuroki Forest Sanctuary", col2: "Big Sur, CA", col3: "Dec 28, 2:00 PM", status: "Pending" },
      { col1: "The Atelier Penthouse", col2: "Marylebone, London", col3: "Jan 05, 11:00 AM", status: "Virtual Tour" },
    ],
  },
  owner: {
    label: "Owner",
    title: "Residence Stewardship",
    subtitle: "Monitor private buyer inquiries, monograph views, and valuation benchmarks.",
    icon: Home,
    metrics: [
      { label: "Active Residences", value: "2", delta: "100% Verified" },
      { label: "Monograph Views", value: "1,480", delta: "+18% this month" },
      { label: "Qualified Inquiries", value: "14", delta: "3 private tours booked" },
      { label: "Estimated Value", value: "$15.3M", delta: "+4.2% YoY" },
    ],
    chartLabel: "Monthly Qualified Buyer Inquiries",
    chartValues: [4, 7, 6, 11, 9, 14],
    tableTitle: "Recent Buyer Inquiries",
    rows: [
      { col1: "Villa Solstice", col2: "Family Office (Zurich)", col3: "Private Tour Request", status: "Scheduled" },
      { col1: "Casa Calma", col2: "Architectural Collector", col3: "Seasonal Lease Inquiry", status: "Reviewing" },
      { col1: "Villa Solstice", col2: "Private Principal (NY)", col3: "Dossier Downloaded", status: "Qualified" },
    ],
  },
  agent: {
    label: "Agent",
    title: "Advisory Portfolio",
    subtitle: "Manage client mandates, private viewings, and active escrow milestones.",
    icon: Briefcase,
    metrics: [
      { label: "Mandated Estates", value: "6", delta: "$47.5M total volume" },
      { label: "Active Clients", value: "19", delta: "5 in late-stage review" },
      { label: "Tours This Week", value: "7", delta: "Montecito & Cap Ferrat" },
      { label: "Escrow Pipeline", value: "$14.2M", delta: "Q1 closing track" },
    ],
    chartLabel: "Monthly Advisory Volume ($M)",
    chartValues: [8.5, 12.0, 9.8, 16.4, 14.2, 21.6],
    tableTitle: "Client Mandate Pipeline",
    rows: [
      { col1: "Domaine des Pins", col2: "Clara Vance", col3: "Due Diligence", status: "In Escrow" },
      { col1: "Villa Solstice", col2: "Clara Vance", col3: "Second Walkthrough", status: "Active" },
      { col1: "The Atelier Penthouse", col2: "Eleanor Ashworth", col3: "Offer Prepared", status: "Negotiation" },
    ],
  },
  builder: {
    label: "Builder",
    title: "Development & Capital Studio",
    subtitle: "Track mass-timber & sustainable development inventory, yields, and unit reservations.",
    icon: Building2,
    metrics: [
      { label: "Active Developments", value: "3", delta: "LEED Platinum Track" },
      { label: "Units Reserved", value: "88%", delta: "11 of 12 leased" },
      { label: "Net Annual Yield", value: "7.8%", delta: "+0.6% above target" },
      { label: "Gross Development Value", value: "$38.4M", delta: "Q4 stabilized" },
    ],
    chartLabel: "Quarterly Yield & Occupancy Index",
    chartValues: [64, 71, 78, 82, 86, 88],
    tableTitle: "Development Inventory Ledger",
    rows: [
      { col1: "Terracotta Commons", col2: "Pearl District, Portland", col3: "7.8% Net Yield", status: "Stabilized" },
      { col1: "Cedar Ridge Pavilions", col2: "Sonoma, CA", col3: "4 Villas Remaining", status: "Pre-Sale" },
      { col1: "Kyoto Timber Court", col2: "Kyoto, Japan", col3: "Design Approval", status: "In Progress" },
    ],
  },
  admin: {
    label: "Admin",
    title: "Marketplace Stewardship",
    subtitle: "Architectural verification queue, partner studios, and global marketplace health.",
    icon: ShieldCheck,
    metrics: [
      { label: "Verified Listings", value: "148", delta: "12 pending review" },
      { label: "Partner Studios", value: "42", delta: "+3 onboarded" },
      { label: "Monthly GMV", value: "$64.2M", delta: "+22% YoY" },
      { label: "Editorial Compliance", value: "99.4%", delta: "Photography audited" },
    ],
    chartLabel: "Marketplace Transaction Volume ($M)",
    chartValues: [32, 38, 44, 51, 58, 64],
    tableTitle: "Architectural Verification Queue",
    rows: [
      { col1: "Limestone Ridge House", col2: "Austin, TX", col3: "Studio Olmos", status: "Needs Audit" },
      { col1: "Nordic Moss Cabin", col2: "Oslo Fjord", col3: "Snøhetta Alumni", status: "Approved" },
      { col1: "Terracotta Commons", col2: "Portland, OR", col3: "Cascadia Timber", status: "Verified" },
    ],
  },
};

function DashboardContent() {
  const searchParams = useSearchParams();
  const initialRole = (searchParams.get("role") as DashboardRole) || "customer";
  const initialModal = searchParams.get("tab") === "list-property";

  const [role, setRole] = useState<DashboardRole>(
    ROLE_META[initialRole] ? initialRole : "customer"
  );
  const [listModalOpen, setListModalOpen] = useState(initialModal);
  const [listingSubmitted, setListingSubmitted] = useState(false);

  const meta = ROLE_META[role];
  const maxVal = Math.max(...meta.chartValues);
  const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return (
    <main className="flex-1 pt-24 pb-20 max-w-7xl mx-auto px-5 sm:px-8 w-full">
      {/* Top Role Switcher & Action Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#D8C7AC]">
        <div>
          <p className="text-xs font-sans tracking-[0.2em] text-[#495744] uppercase mb-2">
            Kamadhenu Green City Workspace
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-[#292720] font-normal">
            {meta.title}
          </h1>
          <p className="mt-1.5 text-sm text-[#292720]/70">{meta.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            onClick={() => {
              setListingSubmitted(false);
              setListModalOpen(true);
            }}
            variant="terracotta"
            size="sm"
          >
            <Plus className="w-4 h-4" />
            List Residence
          </Button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Deep Olive Navigation Sidebar */}
        <aside className="lg:col-span-3 rounded-2xl bg-[#34483B] text-[#F4F0E6] p-5 space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-[#F4F0E6]/15">
            <Compass className="w-5 h-5 text-[#B69A68]" />
            <span className="text-xs font-sans tracking-[0.16em] uppercase text-[#D8C7AC]">
              Dashboard Views
            </span>
          </div>

          <nav className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {(Object.keys(ROLE_META) as DashboardRole[]).map((r) => {
              const Icon = ROLE_META[r].icon;
              const active = role === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-sans font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? "bg-[#495744] text-[#F4F0E6] border border-[#B69A68]/40"
                      : "text-[#F4F0E6]/75 hover:bg-[#495744]/50 hover:text-[#F4F0E6]"
                  }`}
                >
                  <Icon className="w-4 h-4 text-[#B69A68] shrink-0" />
                  <span>{ROLE_META[r].label} Dashboard</span>
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:block pt-4 border-t border-[#F4F0E6]/15 space-y-2">
            <p className="text-xs text-[#D8C7AC]">Supabase Sync</p>
            <p className="text-xs text-[#F4F0E6]/75 leading-relaxed">
              PostgreSQL &amp; Row-Level Security schema ready in{" "}
              <code className="text-[#B69A68]">supabase/schema.sql</code>.
            </p>
          </div>
        </aside>

        {/* Main Analytical & Editorial Workspace */}
        <div className="lg:col-span-9 space-y-8">
          {/* Sandstone KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {meta.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl bg-[#E6DCCB]/75 border border-[#D8C7AC] p-5"
              >
                <p className="text-xs font-sans text-[#495744]">{m.label}</p>
                <p className="font-display text-3xl text-[#292720] mt-2 tabular-nums">
                  {m.value}
                </p>
                <p className="mt-1.5 text-xs font-data text-[#34483B]">
                  {m.delta}
                </p>
              </div>
            ))}
          </div>

          {/* Bespoke Editorial Bar Visualization */}
          <div className="rounded-2xl bg-[#FAF7F0] border border-[#D8C7AC] p-6 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <p className="text-xs font-sans tracking-[0.14em] text-[#495744] uppercase">
                  Performance Monograph
                </p>
                <h2 className="font-display text-2xl text-[#292720] mt-0.5">
                  {meta.chartLabel}
                </h2>
              </div>
              <Badge tone="gold">
                <TrendingUp className="w-3.5 h-3.5 text-[#34483B]" />
                6-Month Trajectory
              </Badge>
            </div>

            <div className="grid grid-cols-6 gap-3 sm:gap-5 items-end h-44 pt-4">
              {meta.chartValues.map((val, idx) => {
                const heightPct = Math.max(18, Math.round((val / maxVal) * 100));
                const isLatest = idx === meta.chartValues.length - 1;
                return (
                  <div key={months[idx]} className="flex flex-col items-center gap-2 h-full justify-end">
                    <span className="text-xs font-data font-medium text-[#495744] tabular-nums">
                      {val}
                    </span>
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full max-w-[44px] rounded-t-xl transition-all duration-500 ${
                        isLatest
                          ? "bg-[#B87559]"
                          : "bg-[#34483B]/85 hover:bg-[#34483B]"
                      }`}
                    />
                    <span className="text-xs font-sans text-[#292720]/70">
                      {months[idx]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Refined Editorial Table */}
          <div className="rounded-2xl bg-[#FAF7F0] border border-[#D8C7AC] overflow-hidden">
            <div className="px-6 py-5 border-b border-[#D8C7AC] flex items-center justify-between">
              <h2 className="font-display text-2xl text-[#292720]">
                {meta.tableTitle}
              </h2>
              <span className="text-xs font-sans text-[#495744]">
                Updated Today
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#D8C7AC]/70 bg-[#E6DCCB]/40 text-xs font-sans font-medium text-[#495744]">
                    <th className="py-3.5 px-6">Residence / Asset</th>
                    <th className="py-3.5 px-6">Counterparty / Location</th>
                    <th className="py-3.5 px-6">Milestone</th>
                    <th className="py-3.5 px-6 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8C7AC]/60 text-sm">
                  {meta.rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#E6DCCB]/30 transition-colors">
                      <td className="py-4 px-6 font-medium text-[#292720]">
                        {row.col1}
                      </td>
                      <td className="py-4 px-6 text-[#292720]/75">{row.col2}</td>
                      <td className="py-4 px-6 font-data text-[#495744]">
                        {row.col3}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <Badge tone="sage">{row.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Portfolio Links */}
          <div className="rounded-2xl bg-[#E6DCCB]/55 border border-[#D8C7AC] p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-xl text-[#292720]">
                Featured Portfolio Residences
              </h3>
              <Link
                href="/properties"
                className="text-xs font-sans font-medium text-[#34483B] hover:text-[#B87559] inline-flex items-center gap-1"
              >
                Browse All <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PROPERTIES.slice(0, 3).map((p) => (
                <Link
                  key={p.id}
                  href={`/properties/${p.slug}`}
                  className="rounded-xl bg-[#F4F0E6] border border-[#D8C7AC] p-4 hover:border-[#34483B] transition-colors"
                >
                  <p className="text-xs text-[#495744]">{p.location}</p>
                  <p className="font-display text-lg text-[#292720] mt-1">
                    {p.title}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-xs text-[#34483B] font-medium">
                    <span>{p.priceFormatted}</span>
                    <span className="inline-flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" /> Inspect
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* List Property Modal */}
      <Dialog
        open={listModalOpen}
        onClose={() => setListModalOpen(false)}
        title="Present an Architectural Residence"
        subtitle="Submit your property for editorial review and architectural verification."
      >
        {listingSubmitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="h-12 w-12 rounded-full bg-[#34483B] text-[#F4F0E6] flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="font-display text-2xl text-[#292720]">
              Submission Received
            </h4>
            <p className="text-sm text-[#292720]/75">
              Our curatorial board will review your architectural dossier and
              contact you within 24 hours.
            </p>
            <Button onClick={() => setListModalOpen(false)} variant="primary">
              Return to Dashboard
            </Button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setListingSubmitted(true);
            }}
            className="space-y-4"
          >
            <Input label="Residence Name" placeholder="Villa Aura" required />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Location" placeholder="Ojai, California" required />
              <Input label="Asking Price (USD)" placeholder="$4,800,000" required />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select label="Category">
                <option>Architectural Villa</option>
                <option>Forest Sanctuary</option>
                <option>Urban Penthouse</option>
                <option>Courtyard Residence</option>
                <option>Coastal Estate</option>
              </Select>
              <Input label="Lead Architect" placeholder="Studio Name" />
            </div>
            <Textarea
              label="Materiality & Landscape Notes"
              rows={3}
              placeholder="Describe the primary materials, natural surroundings, and architectural highlights..."
              required
            />
            <div className="flex justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setListModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Submit for Curation
              </Button>
            </div>
          </form>
        )}
      </Dialog>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F0E6] text-[#292720]">
      <Navbar />
      <Suspense
        fallback={
          <div className="flex-1 pt-36 text-center text-sm text-[#495744]">
            Loading Kamadhenu Green City Workspace...
          </div>
        }
      >
        <DashboardContent />
      </Suspense>
      <Footer />
    </div>
  );
}
