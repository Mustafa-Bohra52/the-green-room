export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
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
}

export interface Hotspot {
  id: string;
  top: number; // percentage
  left: number; // percentage
  productId: string;
  title: string;
  price: number;
  planter: string;
  description: string;
}

export interface JournalPost {
  id: string;
  title: string;
  readTime: string;
  date: string;
  excerpt: string;
  image: string;
}

export interface InstagramFeedPost {
  id: string;
  /**
   * Paste any public Instagram post or reel URL here, e.g.:
   * "https://www.instagram.com/p/SHORTCODE/" or "https://www.instagram.com/reel/SHORTCODE/"
   * Leave empty to display the curated studio preview card until a post URL is linked.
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

// Curated high-aesthetic collection using the user's authentic studio plant photography
export const PRODUCTS: Product[] = [
  {
    id: "haveli-monstera-deliciosa",
    name: "The Haveli Monstera Deliciosa",
    tagline: "Expansive split leaves in handcrafted Udaipur textured stone",
    price: 19800,
    height: "1.8 Metres",
    category: "Sculptural Plants",
    room: "Living Salons",
    sunRating: "UV-50+ SunShield",
    image: "/plants/product_statement_1.jpg",
    hoverImage: "/plants/product_statement_2.jpg",
    zoomImage: "/plants/product_statement_1.jpg",
    planter: "Hand-Carved Mewar Sandstone Urn",
    description:
      "Deeply perforated mature fenestrations cast striking architectural silhouettes across Rajasthani marble floors. Never yellows, droops, or sheds in high temperatures.",
    specs: {
      leafMaterial: "Multi-layered RealTouch polymer with micro-vein molding",
      uvRating: "UV-50+ permanent molecular resin",
      sunExposureTested: "Tested to 48°C direct Udaipur sunlight",
      stemStructure: "Flexible marine-grade steel core wrapped in organic moss",
      potDimensions: "40cm Diameter × 46cm Height",
      totalWeight: "24 kg (Weighted base)",
    },
  },
  {
    id: "royal-sanctuary-ficus",
    name: "The Royal Sanctuary Ficus",
    tagline: "Dense glossy foliage sculpted for high heritage archways and alcoves",
    price: 24500,
    height: "2.3 Metres",
    category: "Statement Trees",
    room: "Hotel Lobbies",
    sunRating: "UV-60+ Hospitality Grade",
    image: "/plants/product_statement_2.jpg",
    hoverImage: "/plants/product_statement_1.jpg",
    zoomImage: "/plants/product_statement_2.jpg",
    planter: "Spun Antique Brass Cylinder",
    description:
      "Architectural crown with rich emerald leaves paired with an antique brass cylinder. Designed for luxury hotel entrances and luxury residential foyers in Rajasthan.",
    specs: {
      leafMaterial: "Bicolor silk-infused polymer with realistic leaf sheen",
      uvRating: "UV-60+ certified fade proof",
      sunExposureTested: "3,000+ hours verified desert durability",
      stemStructure: "Natural gnarled wood composite over steel shaft",
      potDimensions: "45cm Diameter × 52cm Height",
      totalWeight: "31 kg",
    },
  },
  {
    id: "aravali-fiddle-fig",
    name: "The Aravali Fiddle Leaf Fig",
    tagline: "Broad-leaf architectural presence with hand-finished lignin trunk",
    price: 18400,
    height: "2.1 Metres",
    category: "Statement Trees",
    room: "Living Salons",
    sunRating: "UV-50+ SunShield",
    image: "/plants/post_1_1_1.png",
    hoverImage: "/plants/post_1_1_2.png",
    zoomImage: "/plants/post_1_1_1.png",
    planter: "Chiseled Udaipur Limestone Pedestal",
    description:
      "Engineered with 48 individual broad leaves molded from an 80-year-old specimen. The internal steel armature holds its wide sculptural canopy permanently without drooping in the summer heat.",
    specs: {
      leafMaterial: "Multi-layered RealTouch polymer with micro-vein molding",
      uvRating: "UV-50+ permanent molecular resin",
      sunExposureTested: "Tested to 48°C direct Udaipur sunlight",
      stemStructure: "Flexible marine-grade steel core wrapped in hand-flocked bark",
      potDimensions: "38cm Diameter × 45cm Height",
      totalWeight: "22 kg (Weighted base)",
    },
  },
  {
    id: "pichola-olive",
    name: "The Pichola Olive Tree",
    tagline: "Silvery Mediterranean foliage suited for bright palace alcoves",
    price: 22800,
    height: "1.9 Metres",
    category: "Statement Trees",
    room: "Verandas & Terraces",
    sunRating: "UV-50+ SunShield",
    image: "/plants/post_3_1_1.png",
    hoverImage: "/plants/post_3_1_2.png",
    zoomImage: "/plants/post_3_1_1.png",
    planter: "Hand-Spun Antique Brass Planter",
    description:
      "A serene composition of sage-green and silver-backed leaves accented with dark faux olives. Paired with our signature hand-spun antique brass vessel.",
    specs: {
      leafMaterial: "Bicolor silk-infused polymer with realistic leaf sheen",
      uvRating: "UV-50+ certified fade proof",
      sunExposureTested: "2,400+ hours rooftop verified",
      stemStructure: "Natural gnarled wood composite over steel shaft",
      potDimensions: "42cm Diameter × 50cm Height",
      totalWeight: "26 kg",
    },
  },
  {
    id: "mewar-birds-paradise",
    name: "Mewar Strelitzia (Bird of Paradise)",
    tagline: "Giant architectural fan leaves with natural split detailing",
    price: 16200,
    height: "1.7 Metres",
    category: "Architectural Palms",
    room: "Hotel Lobbies",
    sunRating: "UV-50+ SunShield",
    image: "/plants/post_4_1_1.png",
    hoverImage: "/plants/post_4_1_2.png",
    zoomImage: "/plants/post_4_1_1.png",
    planter: "Fluted Travertine Urn",
    description:
      "Subtle natural leaf slits mimic tropical weathering. Unlike live Strelitzia that curl when indoor air conditioning runs, its architectural silhouette stays open and proud.",
    specs: {
      leafMaterial: "High-density polymer with matte non-dust finish",
      uvRating: "Anti-UV Grade 5 (AATCC 16E)",
      sunExposureTested: "Zero yellowing in desert climate",
      stemStructure: "Segmented natural polymer shafts",
      potDimensions: "35cm Diameter × 40cm Height",
      totalWeight: "18 kg",
    },
  },
  {
    id: "fateh-trailing-pothos",
    name: "Fateh Sagar Trailing Pothos & Monstera",
    tagline: "Cascading botanical vines crafted for high archways and ledges",
    price: 7800,
    height: "1.2m Drop",
    category: "Cascading Greenery",
    room: "Jharokha Niches",
    sunRating: "UV-40+ Shade/Sun",
    image: "/plants/post_4_1_3.png",
    hoverImage: "/plants/post_4_1_4.png",
    zoomImage: "/plants/post_4_1_3.png",
    planter: "Terracotta-Limestone Hanging Urn",
    description:
      "Over 120 variegated leaves cascading in varying lengths. Perfect for high heritage arches where watering live vines would stain heritage plaster.",
    specs: {
      leafMaterial: "Waterproof variegated botanical film",
      uvRating: "Indoor & semi-shaded outdoor UV shield",
      sunExposureTested: "Withstands hot dry cross winds",
      stemStructure: "Braided pliable wire strands",
      potDimensions: "25cm Diameter × 22cm Height",
      totalWeight: "6.5 kg",
    },
  },
  {
    id: "lake-palace-palm",
    name: "Lake Palace Royal Palm",
    tagline: "Regal outdoor-certified palm engineered for poolside courtyards",
    price: 34500,
    height: "2.5 Metres",
    category: "Outdoor Greenery",
    room: "Courtyards & Pools",
    sunRating: "Hospitality Extreme UV-60+",
    image: "/plants/post_3_1_2.png",
    hoverImage: "/plants/post_3_1_1.png",
    zoomImage: "/plants/post_3_1_2.png",
    planter: "Weathered Mewar Sandstone Basin",
    description:
      "Designed specifically for luxury hotels and heritage Havelis. Built to withstand blistering 48°C afternoon sun without leaf curl or fading.",
    specs: {
      leafMaterial: "Extreme-grade fluoropolymer botanical fronds",
      uvRating: "Hospitality Grade 60+ UV Inhibitors",
      sunExposureTested: "10-Year outdoor warranty in Rajasthan",
      stemStructure: "Reinforced structural steel core with fibrous palm trunk wrap",
      potDimensions: "55cm Diameter × 60cm Height",
      totalWeight: "42 kg (wind-stable)",
    },
  },
  {
    id: "sculptural-monstera-arcuata",
    name: "Monstera Arcuata in Fluted Stone",
    tagline: "Deep fenestrated foliage in hand-carved Italian travertine",
    price: 14900,
    height: "1.4 Metres",
    category: "Sculptural Plants",
    room: "Executive Studies",
    sunRating: "UV-50+ SunShield",
    image: "/plants/post_4_1_4.png",
    hoverImage: "/plants/post_4_1_1.png",
    zoomImage: "/plants/post_4_1_4.png",
    planter: "Hand-Fluted Limestone Cylinder",
    description:
      "Natural aerial roots wrapped tightly along an organic moss column. Each leaf has distinct cutouts that filter sunlight onto your floor with architectural elegance.",
    specs: {
      leafMaterial: "Micro-textured matte botanical polymer",
      uvRating: "UV-50+ permanent resin",
      sunExposureTested: "Tested for dust accumulation & easy washdown",
      stemStructure: "Reinforced bendable spine",
      potDimensions: "32cm Diameter × 36cm Height",
      totalWeight: "14 kg",
    },
  },
];

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: "living-salons",
    title: "Living Salons & Jharokhas",
    subtitle: "Commanding focal points that frame light and architecture",
    count: "14 botanical styles",
    image: "/plants/post_1_1_1.png",
    accent: "Arched frames",
  },
  {
    id: "hotel-courtyards",
    title: "Boutique Hotel Courtyards",
    subtitle: "Hospitality installations engineered for round-the-clock grandeur",
    count: "9 outdoor tree systems",
    image: "/plants/post_3_1_1.png",
    accent: "Heavy sandstone planters",
  },
  {
    id: "verandas-terraces",
    title: "Lake-Facing Verandas",
    subtitle: "Defies dry heat and sun glare across Lake Pichola & Fateh Sagar",
    count: "11 sun-proof species",
    image: "/plants/post_4_1_1.png",
    accent: "Brass & limestone",
  },
  {
    id: "dining-banquets",
    title: "Dining Rooms & Haveli Halls",
    subtitle: "Pollen-free, insect-free greenery for food service environments",
    count: "8 tabletop & corner pieces",
    image: "/plants/post_4_1_3.png",
    accent: "Zero maintenance",
  },
  {
    id: "executive-studios",
    title: "Executive Studies & Libraries",
    subtitle: "Quiet organic contours to soften books, timber and stone",
    count: "12 sculptural specimens",
    image: "/plants/post_1_1_2.png",
    accent: "Deep moss vessels",
  },
];

export const HOTSPOTS_DATA: Hotspot[] = [
  {
    id: "hs-1",
    top: 38,
    left: 26,
    productId: "aravali-fiddle-fig",
    title: "The Aravali Fiddle Leaf Fig",
    price: 18400,
    planter: "Chiseled Limestone Pedestal",
    description: "2.1m statement tree positioned in the north window bay.",
  },
  {
    id: "hs-2",
    top: 54,
    left: 64,
    productId: "pichola-olive",
    title: "The Pichola Olive Tree",
    price: 22800,
    planter: "Hand-Spun Antique Brass Planter",
    description: "Soft silver foliage reflecting the evening lake glow.",
  },
  {
    id: "hs-3",
    top: 22,
    left: 82,
    productId: "fateh-trailing-pothos",
    title: "Fateh Sagar Trailing Pothos",
    price: 7800,
    planter: "Travertine Arch Urn",
    description: "Draped across custom Rajasthani stone niche molding.",
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: "post-1",
    title: "Why Heritage Hotels in Rajasthan Are Replacing Live Palms",
    readTime: "4 min read",
    date: "September 2026",
    excerpt:
      "Water restrictions, mineral staining on marble, and scorched fronds: how Udaipur’s premier suites maintain lushness without a drop of groundwater.",
    image: "/plants/post_3_1_1.png",
  },
  {
    id: "post-2",
    title: "The 48°C Chamber Test: Engineering Polymers for Desert Sun",
    readTime: "6 min read",
    date: "August 2026",
    excerpt:
      "A peek inside our heat-aging laboratory. How molecular UV-inhibitors prevent discoloration where standard artificial plants turn brittle within months.",
    image: "/plants/post_4_1_2.png",
  },
  {
    id: "post-3",
    title: "Styling the Jharokha: Proportions for Arched Architectural Windows",
    readTime: "3 min read",
    date: "July 2026",
    excerpt:
      "Our lead stylist shares rules for framing natural lake daylight with sculptural branch silhouettes and hand-spun antique brass.",
    image: "/plants/post_1_1_2.png",
  },
];

export const INSTAGRAM_FEED_POSTS: InstagramFeedPost[] = [
  {
    id: "ig-1",
    embedUrl: "",
    mediaType: "post",
    fallbackImage: "/plants/post_1_1_1.png",
    caption:
      "Morning light catching the 2.1m Aravali Fiddle Leaf Fig in a Saheli Nagar salon. Zero watering, zero leaf drop.",
    location: "Saheli Nagar, Udaipur",
    featuredProduct: "The Aravali Fiddle Leaf Fig",
  },
  {
    id: "ig-2",
    embedUrl: "",
    mediaType: "reel",
    fallbackImage: "/plants/post_3_1_1.png",
    caption:
      "Installing the Pichola Olive Tree in spun antique brass overlooking Lake Pichola just before sunset.",
    location: "Lake Pichola, Udaipur",
    featuredProduct: "The Pichola Olive Tree",
  },
  {
    id: "ig-3",
    embedUrl: "",
    mediaType: "post",
    fallbackImage: "/plants/post_4_1_3.png",
    caption:
      "Cascading pothos and monstera foliage draped along sandstone archway moldings—no drip stains on heritage plaster.",
    location: "Old City Haveli",
    featuredProduct: "Fateh Sagar Trailing Pothos",
  },
  {
    id: "ig-4",
    embedUrl: "",
    mediaType: "reel",
    fallbackImage: "/plants/post_4_1_1.png",
    caption:
      "Unpacking the Mewar Strelitzia in fluted Italian travertine. Broad architectural fan leaves that never curl in AC.",
    location: "Fateh Sagar Road",
    featuredProduct: "Mewar Strelitzia (Bird of Paradise)",
  },
  {
    id: "ig-5",
    embedUrl: "",
    mediaType: "post",
    fallbackImage: "/plants/post_3_1_2.png",
    caption:
      "Hospitality courtyard fit-out in Udaipur with UV-60+ sun-shielded royal palms rated for 48°C afternoons.",
    location: "Sajjangarh Foothills",
    featuredProduct: "Lake Palace Royal Palm",
  },
  {
    id: "ig-6",
    embedUrl: "",
    mediaType: "post",
    fallbackImage: "/plants/product_statement_1.jpg",
    caption:
      "Deep split fenestrations of The Haveli Monstera casting late-afternoon shadows across Makrana marble.",
    location: "The Green Room Atelier",
    featuredProduct: "The Haveli Monstera Deliciosa",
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
    question: "Are the Mewar stone and antique brass planters included in the price?",
    answer:
      "Yes. Every specimen arrives pre-anchored in a weighted hand-carved Mewar sandstone, chiseled limestone, fluted travertine, or spun antique brass vessel with protective felt bases so floors remain scratch-free.",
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
      "Yes. Our commercial division handles bulk hotel, palace resort, and design studio fit-outs across Udaipur and India, including CAD spatial clearances, custom stone chiseling, and tiered trade pricing.",
  },
  {
    id: "faq-6",
    question: "Can I visit The Green Room showroom in Udaipur before ordering?",
    answer:
      "Yes. Our atelier and showroom at 7 Saheli Nagar, Near Fatehsagar Lake Road, Udaipur is open Monday to Saturday from 10:00 to 20:00, or you can message our concierge on WhatsApp at +91 294 242 8890.",
  },
];
