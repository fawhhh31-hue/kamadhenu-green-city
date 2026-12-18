import { NextRequest, NextResponse } from "next/server";
import { PROPERTIES } from "@/data/properties";

function generateArchitecturalReply(message: string): {
  reply: string;
  links?: { label: string; href: string }[];
} {
  const q = message.toLowerCase();

  // Check if asking about a specific property
  const matchedProp = PROPERTIES.find(
    (p) =>
      q.includes(p.title.toLowerCase()) ||
      q.includes(p.location.toLowerCase()) ||
      q.includes(p.country.toLowerCase())
  );

  if (matchedProp) {
    return {
      reply: `${matchedProp.title} in ${matchedProp.location} is a ${matchedProp.category} designed by ${matchedProp.architect}. It offers ${matchedProp.bedrooms} bedrooms, ${matchedProp.bathrooms} bathrooms, and ${matchedProp.areaSqFt.toLocaleString()} sq ft at ${matchedProp.priceFormatted}${matchedProp.priceUnit || ""}.`,
      links: [
        { label: `View ${matchedProp.title}`, href: `/properties/${matchedProp.slug}` },
        { label: "Schedule Private Tour", href: "/contact" },
      ],
    };
  }

  // Budget / Price queries
  if (q.includes("price") || q.includes("budget") || q.includes("under") || q.includes("cost")) {
    const affordable = PROPERTIES.filter((p) => p.price <= 6500000);
    const list = affordable
      .map((p) => `• ${p.title} (${p.location}) — ${p.priceFormatted}${p.priceUnit || ""}`)
      .join("\n");
    return {
      reply: `Here are our curated residences under $6.5M (plus seasonal leasing):\n${list}`,
      links: [{ label: "Browse All Residences", href: "/properties" }],
    };
  }

  // Rent / Commercial / Buy
  if (q.includes("rent") || q.includes("lease")) {
    const rentals = PROPERTIES.filter((p) => p.mode === "rent");
    return {
      reply: `For luxury seasonal or long-term leasing, we currently feature ${rentals
        .map((r) => `${r.title} in ${r.location} (${r.priceFormatted}${r.priceUnit || ""})`)
        .join(", ")}.`,
      links: [{ label: "View Rentals", href: "/properties?mode=rent" }],
    };
  }

  if (q.includes("commercial") || q.includes("invest") || q.includes("yield")) {
    return {
      reply:
        "Our flagship investment asset is Terracotta Commons in Portland (7.8% Net Annual Yield, LEED Platinum mass-timber & terracotta mixed-use building at $9,800,000), alongside Domaine des Pins in Côte d'Azur.",
      links: [
        { label: "Explore Investment Assets", href: "/properties?collection=investment" },
      ],
    };
  }

  // Tour / Contact / WhatsApp
  if (q.includes("tour") || q.includes("visit") || q.includes("book") || q.includes("contact") || q.includes("whatsapp")) {
    return {
      reply:
        "You can schedule a private architectural walkthrough directly through our Private Advisory page or message our concierge on WhatsApp at +91 73307 33964.",
      links: [
        { label: "Book Private Consultation", href: "/contact" },
        { label: "Open Residences", href: "/properties" },
      ],
    };
  }

  // Nature / Sustainability
  if (q.includes("nature") || q.includes("green") || q.includes("sustain") || q.includes("eco")) {
    return {
      reply:
        "Every residence at Kamadhenu Green City is audited for natural materiality—hand-honed travertine, rammed earth, FSC cedar, solar integration, and rainwater harvesting. Our woodland highlight is Kuroki Forest Sanctuary in Big Sur.",
      links: [
        { label: "Homes Surrounded by Nature", href: "/properties?collection=nature-surrounded" },
      ],
    };
  }

  // Default welcoming architectural concierge response
  return {
    reply:
      "Welcome to Kamadhenu Green City. I can help you explore our 6 curated architectural residences, filter by budget or location, review investment yields, or arrange a private tour.",
    links: [
      { label: "Explore Residences", href: "/properties" },
      { label: "Contact Advisory", href: "/contact" },
    ],
  };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!message) {
      return NextResponse.json(
        { reply: "Please enter a question about our residences or services." },
        { status: 400 }
      );
    }

    const result = generateArchitecturalReply(message);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { reply: "Unable to process your request right now. Please try again." },
      { status: 500 }
    );
  }
}
