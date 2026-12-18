export type ListingMode = "buy" | "rent" | "commercial";

export type PropertyCollection =
  | "exceptional-residences"
  | "nature-surrounded"
  | "modern-urban"
  | "investment";

export interface Property {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  location: string;
  region: string;
  country: string;
  mode: ListingMode;
  category: string;
  collection: PropertyCollection;
  price: number;
  priceFormatted: string;
  priceUnit?: string;
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  lotSize: string;
  yearBuilt: number;
  architect: string;
  featured: boolean;
  verified: boolean;
  yieldEstimate?: string;
  image: string;
  gallery: string[];
  description: string;
  editorialQuote: string;
  amenities: string[];
  sustainability: string[];
  coordinates: { lat: number; lng: number };
  floorPlan: {
    level: string;
    rooms: string;
    area: string;
  }[];
  agent: {
    name: string;
    title: string;
    email: string;
    phone: string;
    languages: string;
  };
}

export const PROPERTIES: Property[] = [
  {
    id: "prop-01",
    slug: "villa-solstice-montecito",
    title: "Villa Solstice",
    subtitle: "Travertine & Cedar Pavilion Among Heritage Olives",
    location: "Montecito, California",
    region: "Santa Barbara Coast",
    country: "United States",
    mode: "buy",
    category: "Architectural Villa",
    collection: "exceptional-residences",
    price: 8950000,
    priceFormatted: "$8,950,000",
    bedrooms: 5,
    bathrooms: 6,
    areaSqFt: 6420,
    lotSize: "2.4 Acres",
    yearBuilt: 2024,
    architect: "Studio Halcyon & Partners",
    featured: true,
    verified: true,
    image: "/images/hero-villa.jpg",
    gallery: [
      "/images/hero-villa.jpg",
      "/images/penthouse-living.jpg",
      "/images/courtyard-residence.jpg",
      "/images/coastal-estate.jpg",
    ],
    description:
      "Set behind a grove of century-old olive and cypress trees, Villa Solstice pairs hand-honed Roman travertine with warm Western red cedar overhangs. Floor-to-ceiling bronze-framed glazing dissolves the boundary between the main pavilion and a terraced Mediterranean garden, culminating in a 60-foot saltwater reflecting pool.",
    editorialQuote:
      "Designed so morning light moves across limestone walls like a slow sundial.",
    amenities: [
      "60-ft Saltwater Reflecting Pool",
      "Private Olive & Citrus Orchard",
      "Wine Cellar & Tasting Room",
      "Detached Guest Pavilion",
      "Radiant Hydronic Limestone Floors",
      "Outdoor Cedar Tea Terrace",
    ],
    sustainability: [
      "18 kW Integrated Solar Roof",
      "Greywater Botanical Irrigation",
      "Passive Cross-Ventilation",
      "FSC-Certified Cedar Millwork",
    ],
    coordinates: { lat: 34.4367, lng: -119.6321 },
    floorPlan: [
      {
        level: "Main Pavilion",
        rooms: "Great Room, Chef's Limestone Kitchen, Dining Loggia, Primary Suite",
        area: "4,180 sq ft",
      },
      {
        level: "Garden Wing",
        rooms: "3 En-Suite Bedrooms, Library, Wellness Sauna",
        area: "1,490 sq ft",
      },
      {
        level: "Guest Casita",
        rooms: "Private Studio, Kitchenette, Courtyard Deck",
        area: "750 sq ft",
      },
    ],
    agent: {
      name: "Clara Vance",
      title: "Senior Architectural Advisor",
      email: "clara.vance@verdanestates.com",
      phone: "+1 (805) 555-0194",
      languages: "English, French",
    },
  },
  {
    id: "prop-02",
    slug: "kuroki-forest-sanctuary",
    title: "Kuroki Forest Sanctuary",
    subtitle: "Cantilevered Rammed-Earth & Glass Woodland Retreat",
    location: "Big Sur, California",
    region: "Central Coast",
    country: "United States",
    mode: "buy",
    category: "Forest Sanctuary",
    collection: "nature-surrounded",
    price: 6400000,
    priceFormatted: "$6,400,000",
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 4380,
    lotSize: "5.8 Acres",
    yearBuilt: 2023,
    architect: "Kengo & Mori Atelier",
    featured: true,
    verified: true,
    image: "/images/forest-sanctuary.jpg",
    gallery: [
      "/images/forest-sanctuary.jpg",
      "/images/courtyard-residence.jpg",
      "/images/penthouse-living.jpg",
      "/images/hero-villa.jpg",
    ],
    description:
      "Cantilevered lightly above moss-draped granite boulders and coastal redwoods, Kuroki Forest Sanctuary is crafted from site-excavated rammed earth, charred hinoki timber, and acoustic triple-pane glass. Every room frames unbroken canopy views while preserving the natural forest floor below.",
    editorialQuote:
      "Architecture that steps lightly upon the forest floor and listens to the mist.",
    amenities: [
      "Hinoki Wood Soaking Bath",
      "Cantilevered Meditation Deck",
      "Wood-Fired Hearth",
      "Private Redwood Trail Access",
      "Acoustic Music & Reading Loft",
      "Geothermal Climate Control",
    ],
    sustainability: [
      "Site-Sourced Rammed Earth Walls",
      "Rainwater Cistern Filtration",
      "Zero-Disturbance Pier Foundation",
      "Net-Zero Energy Envelope",
    ],
    coordinates: { lat: 36.2704, lng: -121.8081 },
    floorPlan: [
      {
        level: "Canopy Level",
        rooms: "Cantilevered Living Hall, Tea Kitchen, Primary Bath Suite",
        area: "2,820 sq ft",
      },
      {
        level: "Moss Terrace",
        rooms: "3 Woodland Suites, Studio, Thermal Bathhouse",
        area: "1,560 sq ft",
      },
    ],
    agent: {
      name: "Julian Mercer",
      title: "Director of Coastal & Woodland Estates",
      email: "julian.mercer@verdanestates.com",
      phone: "+1 (831) 555-0142",
      languages: "English, Japanese",
    },
  },
  {
    id: "prop-03",
    slug: "the-atelier-penthouse-marylebone",
    title: "The Atelier Penthouse",
    subtitle: "Fluted Oak & Limestone Residence Overlooking Regent's Park",
    location: "Marylebone, London",
    region: "Central London",
    country: "United Kingdom",
    mode: "buy",
    category: "Urban Penthouse",
    collection: "modern-urban",
    price: 5750000,
    priceFormatted: "$5,750,000",
    bedrooms: 3,
    bathrooms: 4,
    areaSqFt: 3450,
    lotSize: "Private Roof Terrace",
    yearBuilt: 2025,
    architect: "Alder & Sloane Architects",
    featured: true,
    verified: true,
    image: "/images/penthouse-living.jpg",
    gallery: [
      "/images/penthouse-living.jpg",
      "/images/terracotta-urban.jpg",
      "/images/hero-villa.jpg",
      "/images/courtyard-residence.jpg",
    ],
    description:
      "Occupying the crowning floor of a boutique limestone-and-terracotta building, The Atelier Penthouse pairs calm park views with bespoke fluted European oak joinery, a carved Belgian limestone fireplace, and a landscaped sky garden.",
    editorialQuote:
      "Quiet tactile warmth high above the treetops of central London.",
    amenities: [
      "Direct Keyed Lift Entry",
      "Landscaped Olive-Tree Sky Terrace",
      "Bespoke Fluted Oak Kitchen",
      "24-Hour Concierge & Valet",
      "Private Wine Locker",
      "Acoustic Gallery Lighting",
    ],
    sustainability: [
      "Air-Source Heat Pump",
      "Triple-Glazed Bronze Casements",
      "Lime Plaster Natural Finishes",
    ],
    coordinates: { lat: 51.5229, lng: -0.1544 },
    floorPlan: [
      {
        level: "Penthouse Floor",
        rooms: "Double Salon, Limestone Dining, Study, 3 En-Suite Bedrooms",
        area: "3,450 sq ft",
      },
      {
        level: "Sky Garden",
        rooms: "Pergola Dining, Botanical Planters, Outdoor Hearth",
        area: "1,120 sq ft",
      },
    ],
    agent: {
      name: "Eleanor Ashworth",
      title: "Partner, European Urban Residences",
      email: "eleanor.ashworth@verdanestates.com",
      phone: "+44 20 7946 0821",
      languages: "English, Italian",
    },
  },
  {
    id: "prop-04",
    slug: "casa-calma-courtyard-mallorca",
    title: "Casa Calma",
    subtitle: "Botanical Courtyard Estate in the Tramuntana Foothills",
    location: "Deia, Mallorca",
    region: "Balearic Islands",
    country: "Spain",
    mode: "rent",
    category: "Courtyard Residence",
    collection: "nature-surrounded",
    price: 28000,
    priceFormatted: "$28,000",
    priceUnit: "/ month",
    bedrooms: 4,
    bathrooms: 5,
    areaSqFt: 4850,
    lotSize: "3.1 Acres",
    yearBuilt: 2022,
    architect: "Taller Marés",
    featured: false,
    verified: true,
    image: "/images/courtyard-residence.jpg",
    gallery: [
      "/images/courtyard-residence.jpg",
      "/images/coastal-estate.jpg",
      "/images/penthouse-living.jpg",
      "/images/hero-villa.jpg",
    ],
    description:
      "Built from local honey-colored marés sandstone around a fragrant central courtyard, Casa Calma offers seasonal and long-term sanctuary living surrounded by wild rosemary, dry-stone terraces, and uninterrupted mountain light.",
    editorialQuote:
      "Evening lantern light across sandstone arches and wild Mediterranean grasses.",
    amenities: [
      "Heated Stone Plunge Pool",
      "Summer Pergola & Wood Oven",
      "Botanical Herb & Fig Garden",
      "Housekeeping & Estate Gardener",
      "Yoga & Atelier Pavilion",
    ],
    sustainability: [
      "Traditional Marés Stone Thermal Mass",
      "Solar Thermal Hot Water",
      "Drought-Tolerant Native Planting",
    ],
    coordinates: { lat: 39.7482, lng: 2.6485 },
    floorPlan: [
      {
        level: "Courtyard Level",
        rooms: "Living Loggia, Farmhouse Kitchen, 3 Garden Suites",
        area: "3,450 sq ft",
      },
      {
        level: "Upper Gallery",
        rooms: "Primary Suite, Terrace Library",
        area: "1,400 sq ft",
      },
    ],
    agent: {
      name: "Mateo Serra",
      title: "Mediterranean Estates Specialist",
      email: "mateo.serra@verdanestates.com",
      phone: "+34 971 555 0188",
      languages: "Spanish, Catalan, English",
    },
  },
  {
    id: "prop-05",
    slug: "cap-ferrat-limestone-estate",
    title: "Domaine des Pins",
    subtitle: "Symmetrical Coastal Limestone Estate Above the Pine Cove",
    location: "Saint-Jean-Cap-Ferrat",
    region: "Côte d'Azur",
    country: "France",
    mode: "buy",
    category: "Coastal Estate",
    collection: "exceptional-residences",
    price: 14200000,
    priceFormatted: "$14,200,000",
    bedrooms: 6,
    bathrooms: 7,
    areaSqFt: 7900,
    lotSize: "1.9 Acres",
    yearBuilt: 2024,
    architect: "Atelier Provençal",
    featured: true,
    verified: true,
    yieldEstimate: "5.4% Seasonal Yield",
    image: "/images/coastal-estate.jpg",
    gallery: [
      "/images/coastal-estate.jpg",
      "/images/hero-villa.jpg",
      "/images/courtyard-residence.jpg",
      "/images/penthouse-living.jpg",
    ],
    description:
      "Poised above umbrella pines and calm turquoise coves, Domaine des Pins exemplifies classical architectural symmetry translated into contemporary limestone, teak shutters, and shaded dining terraces.",
    editorialQuote:
      "Where maritime pines frame the horizon in quiet architectural proportion.",
    amenities: [
      "Private Coastal Path Access",
      "Infinity Lap Pool & Poolhouse",
      "6-Car Subterranean Gallery",
      "Hammam & Fitness Suite",
      "Staff Quarters",
    ],
    sustainability: [
      "Seawater Heat Exchange",
      "Mediterranean Xeriscape Gardens",
      "Natural Lime & Stone Facade",
    ],
    coordinates: { lat: 43.6889, lng: 7.3292 },
    floorPlan: [
      {
        level: "Sea Terrace Level",
        rooms: "Grand Salon, Formal Dining, Boffi Kitchen, Study",
        area: "3,900 sq ft",
      },
      {
        level: "Upper & Garden Levels",
        rooms: "6 En-Suite Bedrooms, Wellness Spa, Cinema",
        area: "4,000 sq ft",
      },
    ],
    agent: {
      name: "Clara Vance",
      title: "Senior Architectural Advisor",
      email: "clara.vance@verdanestates.com",
      phone: "+1 (805) 555-0194",
      languages: "English, French",
    },
  },
  {
    id: "prop-06",
    slug: "terracotta-commons-portland",
    title: "Terracotta Commons",
    subtitle: "Planted Brick & Bronze Mixed-Use Architectural Flagship",
    location: "Pearl District, Portland",
    region: "Pacific Northwest",
    country: "United States",
    mode: "commercial",
    category: "Architectural Commercial",
    collection: "investment",
    price: 9800000,
    priceFormatted: "$9,800,000",
    bedrooms: 12,
    bathrooms: 14,
    areaSqFt: 18400,
    lotSize: "0.45 Acres",
    yearBuilt: 2025,
    architect: "Cascadia Timber & Clay",
    featured: true,
    verified: true,
    yieldEstimate: "7.8% Net Annual Yield",
    image: "/images/terracotta-urban.jpg",
    gallery: [
      "/images/terracotta-urban.jpg",
      "/images/penthouse-living.jpg",
      "/images/courtyard-residence.jpg",
      "/images/hero-villa.jpg",
    ],
    description:
      "An award-recognized mass-timber and hand-fired terracotta building featuring planted travertine balconies, ground-floor design galleries, and 12 turnkey architectural residences delivering stabilized institutional-grade yield.",
    editorialQuote:
      "Civic warmth crafted from hand-fired clay, dark bronze, and living olive terraces.",
    amenities: [
      "12 Fully Leased Boutique Residences",
      "Ground-Floor Design Gallery Retail",
      "Mass-Timber Acoustic Ceilings",
      "Automated Balconies Irrigation",
      "EV-Ready Underground Garage",
    ],
    sustainability: [
      "Cross-Laminated Timber Structure",
      "LEED Platinum Certified",
      "Heat-Recovery Ventilation",
    ],
    coordinates: { lat: 45.5267, lng: -122.6834 },
    floorPlan: [
      {
        level: "Ground Gallery",
        rooms: "Double-Height Retail & Architectural Lobby",
        area: "4,600 sq ft",
      },
      {
        level: "Levels 2 – 5",
        rooms: "12 Two-Bedroom Planted Terrace Residences",
        area: "13,800 sq ft",
      },
    ],
    agent: {
      name: "Henrik Lindqvist",
      title: "Head of Capital & Investment Advisory",
      email: "henrik.lindqvist@verdanestates.com",
      phone: "+1 (503) 555-0167",
      languages: "English, Swedish",
    },
  },
];

export const DESTINATIONS = [
  {
    name: "Montecito & Big Sur",
    country: "California",
    listingsCount: 18,
    tagline: "Coastal limestone pavilions & redwood sanctuaries",
    image: "/images/hero-villa.jpg",
  },
  {
    name: "Côte d'Azur",
    country: "France",
    listingsCount: 14,
    tagline: "Pine-framed Mediterranean estates above quiet coves",
    image: "/images/coastal-estate.jpg",
  },
  {
    name: "Deia & Tramuntana",
    country: "Mallorca",
    listingsCount: 11,
    tagline: "Honey-stone courtyard homes & olive terraces",
    image: "/images/courtyard-residence.jpg",
  },
  {
    name: "Marylebone & Mayfair",
    country: "London",
    listingsCount: 22,
    tagline: "Tactile park-facing penthouses & heritage townhouses",
    image: "/images/penthouse-living.jpg",
  },
];

export const JOURNAL_ARTICLES = [
  {
    slug: "architecture-of-quiet-materials",
    title: "The Architecture of Quiet Materials: Travertine, Rammed Earth & Cedar",
    category: "Materiality",
    readTime: "6 min read",
    date: "December 2026",
    excerpt:
      "Why the most enduring contemporary residences trade high-gloss spectacle for stone, limewash, and timber that patinate gracefully with the landscape.",
    image: "/images/forest-sanctuary.jpg",
  },
  {
    slug: "biophilic-courtyards-modern-living",
    title: "Designing Around the Courtyard: Bringing Wild Gardens Indoors",
    category: "Landscape",
    readTime: "5 min read",
    date: "November 2026",
    excerpt:
      "How contemporary architects are reviving the Mediterranean and Kyoto courtyard typology to create microclimates of shade, water, and bird-song.",
    image: "/images/courtyard-residence.jpg",
  },
  {
    slug: "sustainable-luxury-yield-2027",
    title: "Why Mass-Timber & Net-Zero Estates Outperform Traditional Luxury Assets",
    category: "Investment",
    readTime: "7 min read",
    date: "November 2026",
    excerpt:
      "An analytical look at cap rates, tenant retention, and long-term appreciation across verified sustainable architectural developments.",
    image: "/images/terracotta-urban.jpg",
  },
];
