export interface Product {
  id: string;
  name: string;
  tagline: string;
  height: string;
  category: string;
  room: string;
  sunRating: string;
  image: string;
  hoverImage: string;
  zoomImage: string;
  planter: string;
  description: string;
  specs: {
    leafMaterial: string;
    uvRating: string;
    sunExposureTested: string;
    stemStructure: string;
    potDimensions: string;
    totalWeight: string;
  };
}

export interface RoomCategory {
  id: string;
  title: string;
  subtitle: string;
  count: string;
  image: string;
  accent: string;
  filterCategory: string;
}

export interface Hotspot {
  id: string;
  top: number; // percentage
  left: number; // percentage
  productId: string;
  title: string;
  planter: string;
  description: string;
}

export interface JournalPost {
  id: string;
  title: string;
  readTime: string;
  date: string;
  excerpt: string;
  paragraphs: string[];
  image: string;
}

export interface InstagramFeedPost {
  id: string;
  /**
   * Paste any public Instagram post or reel URL here, e.g.:
   * "https://www.instagram.com/p/SHORTCODE/" or "https://www.instagram.com/reel/SHORTCODE/"
   * Leave empty to display the curated Green Room studio preview card until a post URL is linked.
   */
  embedUrl: string;
  mediaType: "post" | "reel";
  fallbackImage: string;
  caption: string;
  location: string;
  featuredProduct?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const INSTAGRAM_PROFILE = {
  handle: "@thegreenroom.space",
  url: "https://www.instagram.com/thegreenroom.space/",
};

// Curated Green Room collection mapped accurately to studio botanical photography
export const PRODUCTS: Product[] = [
  {
    id: "monstera-brass-pedestal",
    name: "Monstera Deliciosa in Spun Brass",
    tagline: "Deeply fenestrated split leaves in a hand-spun brass bowl on a fluted plinth",
    height: "1.8 Metres",
    category: "Sculptural Plants",
    room: "Living Salons",
    sunRating: "UV-50+ SunShield",
    image: "/plants/product_statement_2.jpg",
    hoverImage: "/plants/product_statement_1.jpg",
    zoomImage: "/plants/product_statement_2.jpg",
    planter: "Hand-Spun Brass Bowl & Fluted Cream Plinth",
    description:
      "Lush perforated Monstera foliage anchored in white river pebbles atop a hand-spun brushed brass bowl and fluted architectural plinth. Holds its sculptural form permanently without wilting or leaf drop.",
    specs: {
      leafMaterial: "Multi-layered RealTouch polymer with micro-vein molding",
      uvRating: "UV-50+ permanent molecular resin",
      sunExposureTested: "Tested to 48°C sunlit Udaipur interiors",
      stemStructure: "Flexible steel-core petioles with natural arch curve",
      potDimensions: "44cm Brass Bowl · 90cm Total Plinth Height",
      totalWeight: "24 kg (Weighted stone plinth)",
    },
  },
  {
    id: "strelitzia-brass-pedestal",
    name: "Bird of Paradise in Spun Brass",
    tagline: "Broad paddle-shaped tropical fronds elevated on a fluted stone pedestal",
    height: "1.9 Metres",
    category: "Sculptural Plants",
    room: "Hotel Lobbies",
    sunRating: "UV-50+ SunShield",
    image: "/plants/product_statement_1.jpg",
    hoverImage: "/plants/product_statement_2.jpg",
    zoomImage: "/plants/product_statement_1.jpg",
    planter: "Hand-Spun Brass Bowl & Fluted Cream Plinth",
    description:
      "Broad architectural Bird of Paradise foliage finished with realistic midrib veining and natural leaf-edge detailing. Unlike live Strelitzia that curl under air conditioning, its upright silhouette stays open year-round.",
    specs: {
      leafMaterial: "High-density matte polymer with tactile midrib grain",
      uvRating: "UV-50+ fade-resistant resin",
      sunExposureTested: "Zero yellowing in bright window bays",
      stemStructure: "Segmented reinforced botanical stalks",
      potDimensions: "44cm Brass Bowl · 90cm Total Plinth Height",
      totalWeight: "23 kg (Weighted plinth base)",
    },
  },
  {
    id: "signature-ficus-tree",
    name: "The Signature Ficus Tree",
    tagline: "Full glossy emerald canopy with a hand-textured natural trunk in limestone",
    height: "2.3 Metres",
    category: "Statement Trees",
    room: "Hotel Lobbies",
    sunRating: "UV-60+ Hospitality Grade",
    image: "/plants/post_4_1_3.png",
    hoverImage: "/plants/post_4_1_2.png",
    zoomImage: "/plants/post_4_1_2.png",
    planter: "Textured Cream Limestone Planter with River Pebbles",
    description:
      "An expansive emerald Ficus canopy supported by an articulated multi-branch trunk and set in white pebbles inside a textured limestone vessel. Built for tall foyers, boutique lobbies, and sunlit living salons.",
    specs: {
      leafMaterial: "Bicolor silk-infused polymer with natural chlorophyll sheen",
      uvRating: "UV-60+ certified fade-proof foliage",
      sunExposureTested: "3,000+ hours verified heat & glare durability",
      stemStructure: "Natural gnarled wood composite over tempered steel shaft",
      potDimensions: "46cm Diameter × 48cm Height",
      totalWeight: "28 kg (Weighted base)",
    },
  },
  {
    id: "autumn-maple-tree",
    name: "The Autumn Maple Statement Tree",
    tagline: "Warm amber and terracotta maple canopy in a fluted charcoal vessel",
    height: "2.0 Metres",
    category: "Statement Trees",
    room: "Dining & Lounge Spaces",
    sunRating: "UV-50+ SunShield",
    image: "/plants/hero_plant.png",
    hoverImage: "/plants/post_4_1_3.png",
    zoomImage: "/plants/hero_plant.png",
    planter: "Fluted Matte Charcoal Vessel with White Pebbles",
    description:
      "Hand-layered autumn maple foliage bringing rich seasonal amber warmth to neutral plaster walls and travertine floors—without a single fallen leaf to sweep.",
    specs: {
      leafMaterial: "Color-fast UV-stabilized multi-tone foliage polymer",
      uvRating: "UV-50+ permanent pigment lock",
      sunExposureTested: "Tested for high-glare atrium corners",
      stemStructure: "Articulated multi-branch steel armature",
      potDimensions: "38cm Diameter × 44cm Height",
      totalWeight: "21 kg (Weighted base)",
    },
  },
  {
    id: "broadleaf-alocasia",
    name: "Broad-Leaf Alocasia",
    tagline: "Glossy heart-shaped elephant ear leaves in textured sandstone",
    height: "1.4 Metres",
    category: "Indoor Greenery",
    room: "Executive Studies",
    sunRating: "UV-50+ SunShield",
    image: "/plants/post_4_1_1.png",
    hoverImage: "/plants/post_4_1_4.png",
    zoomImage: "/plants/post_4_1_4.png",
    planter: "Textured Warm Sandstone Pot with River Pebbles",
    description:
      "Sculptural deep-green Alocasia leaves with crisp embossed veining and glossy natural sheen. Anchored in a tactile sandstone pot topped with river pebbles for studies, timber lounges, and suites.",
    specs: {
      leafMaterial: "Micro-textured glossy botanical polymer",
      uvRating: "UV-50+ permanent resin",
      sunExposureTested: "Anti-static dust-repelling surface finish",
      stemStructure: "Reinforced bendable petioles",
      potDimensions: "36cm Diameter × 38cm Height",
      totalWeight: "15 kg",
    },
  },
  {
    id: "variegated-dieffenbachia",
    name: "Variegated Dieffenbachia",
    tagline: "Cream-and-emerald patterned foliage in a speckled terrazzo stone cylinder",
    height: "1.5 Metres",
    category: "Indoor Greenery",
    room: "Living Salons",
    sunRating: "UV-50+ SunShield",
    image: "/plants/post_3_1_1.png",
    hoverImage: "/plants/post_3_1_2.png",
    zoomImage: "/plants/post_3_1_2.png",
    planter: "Speckled Stone Cylinder with White Pebbles",
    description:
      "Richly variegated Dieffenbachia leaves bringing effortless contrast against leather, oak, and warm neutral walls. Zero toxicity, zero sap, and zero watering ever required.",
    specs: {
      leafMaterial: "Dual-pigment variegated polymer with matte leaf backing",
      uvRating: "UV-50+ non-fading indoor/semi-outdoor resin",
      sunExposureTested: "Resists dry air-conditioned and desert interiors",
      stemStructure: "Clustered natural polymer canes over steel core",
      potDimensions: "34cm Diameter × 38cm Height",
      totalWeight: "16 kg",
    },
  },
  {
    id: "architectural-foxtail-grass",
    name: "Architectural Foxtail Grass",
    tagline: "Feathery chartreuse-green plumes in a textured limestone egg planter",
    height: "1.7 Metres",
    category: "Ornamental Grasses",
    room: "Verandas & Terraces",
    sunRating: "UV-50+ SunShield",
    image: "/plants/post_1_1_1.png",
    hoverImage: "/plants/post_1_1_2.png",
    zoomImage: "/plants/post_1_1_2.png",
    planter: "Textured Cream Limestone Egg Vessel with Pebbles",
    description:
      "Soft sunlit plumes rising above slender upright grass blades in a sculptural limestone vessel. Designed to catch natural window light in verandas, corner bays, and serene living spaces.",
    specs: {
      leafMaterial: "Fine-filament UV-stabilized botanical polymer plumes",
      uvRating: "UV-50+ sun-shielded fibers",
      sunExposureTested: "Tested for direct window light & breeze recovery",
      stemStructure: "Multi-stalk weighted core anchored in river stone",
      potDimensions: "38cm Diameter × 42cm Height",
      totalWeight: "18 kg",
    },
  },
];

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: "living-salons",
    title: "Living Salons & Lounges",
    subtitle: "Sculptural focal points that soften timber, leather, and stone",
    count: "Statement & medium forms",
    image: "/plants/product_statement_2.jpg",
    accent: "Brass & fluted plinths",
    filterCategory: "Sculptural Plants",
  },
  {
    id: "hotel-lobbies",
    title: "Hotel Lobbies & Courtyards",
    subtitle: "Hospitality-grade trees engineered for round-the-clock poise",
    count: "Tall statement trees",
    image: "/plants/post_4_1_3.png",
    accent: "Heavy limestone vessels",
    filterCategory: "Statement Trees",
  },
  {
    id: "verandas-terraces",
    title: "Sunlit Windows & Verandas",
    subtitle: "Feathery botanical movement built for Rajasthan daylight and glare",
    count: "Sun-tested grasses & trees",
    image: "/plants/post_1_1_1.png",
    accent: "UV-50+ SunShield",
    filterCategory: "Ornamental Grasses",
  },
  {
    id: "dining-lounges",
    title: "Dining Rooms & Hospitality Suites",
    subtitle: "Pollen-free, zero-shedding greenery for culinary and lounge spaces",
    count: "Seasonal & emerald canopies",
    image: "/plants/hero_plant.png",
    accent: "Zero maintenance",
    filterCategory: "Statement Trees",
  },
  {
    id: "executive-studies",
    title: "Executive Studies & Timber Rooms",
    subtitle: "Broad-leaf tropicals crafted to complement oak, walnut, and marble",
    count: "Rich tropical foliage",
    image: "/plants/post_4_1_1.png",
    accent: "Textured sandstone pots",
    filterCategory: "Indoor Greenery",
  },
];

export const HOTSPOTS_DATA: Hotspot[] = [
  {
    id: "hs-1",
    top: 46,
    left: 60,
    productId: "architectural-foxtail-grass",
    title: "Architectural Foxtail Grass",
    planter: "Textured Cream Limestone Egg Vessel",
    description:
      "1.7m feathery plumes catching morning window light beside sheer drapery.",
  },
  {
    id: "hs-2",
    top: 48,
    left: 14,
    productId: "broadleaf-alocasia",
    title: "Console Foliage Accent",
    planter: "Natural Stone Table Vessel",
    description:
      "Compact architectural greenery styled along warm timber shelving.",
  },
  {
    id: "hs-3",
    top: 80,
    left: 59,
    productId: "variegated-dieffenbachia",
    title: "Weighted Limestone & River Pebbles",
    planter: "Hand-Finished Stone Vessel",
    description:
      "Pre-weighted stone vessel finished with smooth natural river pebbles and felt base protection.",
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: "post-1",
    title: "Why Rajasthan Properties Are Turning to Hospitality-Grade Greenery",
    readTime: "4 min read",
    date: "September 2026",
    excerpt:
      "Hard water mineral staining, summer heat stress, and constant maintenance: how Udaipur homes and boutique hotels keep rooms lush without groundwater.",
    paragraphs: [
      "In an arid climate like Rajasthan, maintaining live tropical plants inside sunlit rooms creates a constant battle with municipal hard water, afternoon glare, and air-conditioning drafts.",
      "By specifying UV-50+ and UV-60+ polymer specimens anchored in weighted limestone, sandstone, or spun brass vessels, The Green Room gives architects and homeowners permanent botanical warmth with zero floor staining or watering.",
    ],
    image: "/plants/post_4_1_3.png",
  },
  {
    id: "post-2",
    title: "Inside Our Botanical Craft: From Real Leaf Molds to Spun Brass",
    readTime: "5 min read",
    date: "August 2026",
    excerpt:
      "How micro-vein molding, anti-static dust coatings, and weighted stone plinths separate architectural specimens from ordinary faux plants.",
    paragraphs: [
      "Standard artificial plants give themselves away through flat plastic sheen and brittle dye coatings that fade after one summer near a bright window.",
      "Every Green Room specimen embeds UV inhibitors directly inside the polymer resin, paired with steel-core stems you can articulate to your exact alcove and heavy stone or brass vessels topped with natural river pebbles.",
    ],
    image: "/plants/product_statement_2.jpg",
  },
  {
    id: "post-3",
    title: "Proportion & Light: Pairing Statement Foliage with Plaster and Stone",
    readTime: "3 min read",
    date: "July 2026",
    excerpt:
      "Notes from our Udaipur atelier on choosing between tall Ficus canopies, broad Alocasia leaves, and airy Foxtail Grass for your room geometry.",
    paragraphs: [
      "Tall ceilings and stone walls demand silhouettes with clear negative space and grounded vessel weight—such as our Signature Ficus Tree in limestone or Monstera Deliciosa on a fluted plinth.",
      "Near floor-to-ceiling sheer curtains, airy plumes like our Architectural Foxtail Grass diffuse daylight softly without blocking the view outside.",
    ],
    image: "/plants/post_1_1_1.png",
  },
];

export const INSTAGRAM_FEED_POSTS: InstagramFeedPost[] = [
  {
    id: "ig-1",
    embedUrl: "",
    mediaType: "post",
    fallbackImage: "/plants/product_statement_2.jpg",
    caption:
      "Monstera Deliciosa in our hand-spun brass bowl atop a fluted cream plinth—sculptural fenestrations for sunlit salons.",
    location: "The Green Room Atelier, Udaipur",
    featuredProduct: "Monstera Deliciosa in Spun Brass",
  },
  {
    id: "ig-2",
    embedUrl: "",
    mediaType: "reel",
    fallbackImage: "/plants/post_4_1_3.png",
    caption:
      "Styling the 2.3m Signature Ficus Tree against warm limestone masonry. Full emerald canopy, zero leaf drop.",
    location: "Saheli Nagar, Udaipur",
    featuredProduct: "The Signature Ficus Tree",
  },
  {
    id: "ig-3",
    embedUrl: "",
    mediaType: "post",
    fallbackImage: "/plants/post_1_1_1.png",
    caption:
      "Morning light catching our Architectural Foxtail Grass in a textured limestone egg planter with white pebbles.",
    location: "Fateh Sagar Road, Udaipur",
    featuredProduct: "Architectural Foxtail Grass",
  },
  {
    id: "ig-4",
    embedUrl: "",
    mediaType: "reel",
    fallbackImage: "/plants/post_4_1_1.png",
    caption:
      "Glossy heart-shaped Broad-Leaf Alocasia paired with warm walnut cabinetry and textured sandstone.",
    location: "Private Residence, Udaipur",
    featuredProduct: "Broad-Leaf Alocasia",
  },
  {
    id: "ig-5",
    embedUrl: "",
    mediaType: "post",
    fallbackImage: "/plants/post_3_1_1.png",
    caption:
      "Variegated Dieffenbachia in a speckled stone cylinder—high-contrast botanical texture without watering or sap.",
    location: "Udaipur Design Studio",
    featuredProduct: "Variegated Dieffenbachia",
  },
  {
    id: "ig-6",
    embedUrl: "",
    mediaType: "post",
    fallbackImage: "/plants/product_statement_1.jpg",
    caption:
      "Bird of Paradise leaves elevated in spun brushed brass on a fluted pedestal. Crisp and upright in every season.",
    location: "The Green Room Atelier, Udaipur",
    featuredProduct: "Bird of Paradise in Spun Brass",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Do The Green Room artificial plants fade in direct Udaipur sunlight?",
    answer:
      "No. Every botanical specimen is molded with UV-50+ or hospitality-grade UV-60+ molecular resin inhibitors tested to 48°C, backed by our 10-year Udaipur architectural anti-fade warranty.",
  },
  {
    id: "faq-2",
    question: "Are the stone and spun brass planters included with every specimen?",
    answer:
      "Yes. Every Green Room piece arrives pre-anchored in a weighted limestone, sandstone, fluted plinth, or hand-spun brass vessel topped with natural river pebbles and protective felt bases.",
  },
  {
    id: "faq-3",
    question: "Will these planters stain Makrana marble or teak floors?",
    answer:
      "Never. Because our trees require zero watering, there is no drainage runoff, calcium water-ring staining, soil overflow, or root mold on Makrana marble, Udaipur stone, or hardwood floors.",
  },
  {
    id: "faq-4",
    question: "How do I clean desert dust off the foliage?",
    answer:
      "All leaves are treated with an anti-static dust-repelling finish. A light quarterly sweep with a dry microfiber cloth or damp wipe keeps the foliage crisp and natural.",
  },
  {
    id: "faq-5",
    question: "Do you supply bulk artificial trees for heritage hotels and resorts across Rajasthan?",
    answer:
      "Yes. Our commercial division handles bulk hotel, palace resort, and design studio fit-outs across Udaipur and India, including CAD spatial clearances, custom stone finishes, and dedicated project coordination.",
  },
  {
    id: "faq-6",
    question: "Can I visit The Green Room showroom in Udaipur before enquiring?",
    answer:
      "Yes. Our atelier and showroom at 7 Saheli Nagar, Near Fatehsagar Lake Road, Udaipur is open Monday to Saturday from 10:00 to 20:00, or you can message our concierge on WhatsApp at +91 294 242 8890.",
  },
];
