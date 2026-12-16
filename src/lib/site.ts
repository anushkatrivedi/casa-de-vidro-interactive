export function assetPath(p: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "/casa-de-vidro";
  return `${base}${p}`;
}

export type Plate = {
  id: string;
  src: string;
  alt: string;
  label: string;
  caption?: string;
  ratio: string;
  width: number;
  height: number;
};

const whatsappMessage = "Can I get more information on Casa de Vidro?";

export const brand = {
  name: "Casa de Vidro",
  latin: "Casa de Vidro — Portuguese for “glass house”.",
  tagline:
    "A glass house wrapped in bright terracotta, lifted into the trees. An architectural statement in the heart of Goa.",
  cta: "Arrange a private viewing",
  email: "antus@prosperraglobalrealty.com",
  phone: "+919810035255",
  phoneDisplay: "+91 98100 35255",
  whatsapp: "919810035255",
  whatsappMessage,
  whatsappUrl: `https://wa.me/919810035255?text=${encodeURIComponent(whatsappMessage)}`,
  instagram: "https://www.instagram.com/encanto.homes/",
  address: "Kudal, Madla Bhat Rd, Siolim, Goa 403517",
  logo: {
    src: "/images/brand/casa-de-vidro-logo.png",
    alt: "Casa de Vidro",
    width: 1862,
    height: 845,
  },
  encantoLogo: {
    src: "/images/brand/encanto-homes-logo.png",
    alt: "Encanto Homes",
    width: 480,
    height: 344,
  },
};

export const heroLabel = "";

export const heroPlate = {
  src: "/images/interior/indoor-outdoor.jpg",
  alt: "Casa de Vidro — the indoor-outdoor living space.",
  width: 2400,
  height: 1600,
};

export const manifesto = {
  line: "It’s not just a villa; it’s a living, breathing dialogue between bold modern geometry and the rhythm of the landscape.",
  author: ""
};

export const mapPlate: Plate = {
  id: "map",
  src: "/images/site/map.jpg",
  alt: "Map showing the setting of Casa de Vidro in Siolim, Goa.",
  label: "The setting",
  caption: "Siolim, Goa — where the house stands",
  ratio: "landscape",
    width: 1536,
    height: 1024,
};

export const housePlates: Plate[] = [
  // {
  //   id: "exterior-secondary",
  //   src: "/images/exterior/exterior-secondary.jpg",
  //   alt: "Secondary exterior view of Casa de Vidro against the greenery.",
  //   label: "The Exterior",
  //   caption: "Expansive glass meets soaring triple-height volumes, drawing coastal light deep inside.",
  //   ratio: "landscape",
  //   width: 2000,
  //   height: 1349,
  // },
  {
    id: "exterior-2",
    src: "/images/exterior/exterior-wide.jpg",
    alt: "Wide view of the Casa de Vidro exterior showing the terracotta walls and glazing.",
    label: "The Mansion - An Origami Home",
    caption: "Bold terracotta columns meet folded origami roof in a home built to make a statement.",
    ratio: "wide",
    width: 2000,
    height: 1493,
  },
  {
    id: "exterior-balcao",
    src: "/images/exterior/entry-balcao.jpg",
    alt: "The balcao entry veranda at Casa de Vidro.",
    label: "The Balcão — Entry",
    caption: "A modern Goan balcão recessed into the façade, framing a calm pause before stepping inside.",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  }
];

export const poolPlates: Plate[] = [
  {
    id: "pool",
    src: "/images/pool/pool.jpg",
    alt: "The pool at Casa de Vidro.",
    label: "The Pool",
    caption: "The water isn't tucked away at the edge—its carved right into the architecture",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "pool-bar",
    src: "/images/pool/pool-bar.jpg",
    alt: "The pool and bar at Casa de Vidro.",
    label: "The Pool — Bar",
    caption: "Flowing alongside the central living pavilion, it's anchored by a sunken pool bar set beneath sculptural columns and exposed concrete",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  }
];

export const centralLivingPlates: Plate[] = [
   {
    id: "central-living",
    src: "/images/central_living/central-living.jpg",
    alt: "The central living room at Casa de Vidro.",
    label: "Central Living",
    caption: "The central living pavilion isn’t designed merely as a lounge, but as an open, sunlit sanctuary for slow mornings..",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "central-living-pool",
    src: "/images/central_living/central-living-pool.jpg",
    alt: "The central living space opening toward the pool.",
    label: "Central Living",
    caption: "Opening straight onto the pool, it’s where everything naturally converges at Casa de Vidro.",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "central-top-down",
    src: "/images/central_living/top-down.jpg",
    alt: "A top-down view of the central living volume.",
    label: "Central Living",
    caption: "From the upper bridge, clean geometry and a sweeping cane light reveal the gravitational centre of the home.",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "central-indoor-outdoor",
    src: "/images/central_living/indoor-outdoor.jpg",
    alt: "The central living space opened to the outdoors at Casa de Vidro.",
    label: "Central Living",
    caption: "Designed to blur the line between indoors and out.",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  // {
  //   id: "central-kitchen",
  //   src: "/images/central_living/main-kitchen.jpg",
  //   alt: "The main kitchen at Casa de Vidro.",
  //   label: "The Kitchen",
  //   caption: "The main kitchen, open to the central living space.",
  //   ratio: "landscape",
  //   width: 2000,
  //   height: 1333,
  // },
  // {
  //   id: "central-bridge",
  //   src: "/images/central_living/bridge.jpg",
  //   alt: "The bridge across the central volume.",
  //   label: "The Bridge",
  //   caption: "The bridge across the volume.",
  //   ratio: "portrait",
  //   width: 2000,
  //   height: 3000,
  // },
];

export const leisurePlates: Plate[] = [
  {
    id: "leisure-den-lounge",
    src: "/images/leisure/den-lounge.jpg",
    alt: "The den and lounge opening to the pool.",
    label: "Den & Lounge",
    caption: "A relaxed lounge beside the water with a pool table, built for unscripted hours and friendly wagers.",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "leisure-outdoor-deck",
    src: "/images/leisure/outdoor-deck.jpg",
    alt: "The outdoor deck at Casa de Vidro.",
    label: "Outdoor Deck",
    caption: "Opening directly off the living and dining, a quiet garden lounge is framed by angled terracotta walls and raw laterite",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "leisure-outdoor-deck-garden",
    src: "/images/leisure/outdoor-deck-garden.jpg",
    alt: "The outdoor deck opening to the garden.",
    label: "Outdoor Deck — Garden",
    caption: "Surrounded by lush greenery, an outdoor deck designed for quiet coffees in soft Goan light.",
    ratio: "landscape",
    width: 2000,
    height: 1500,
  },
  {
    id: "leisure-family-living",
    src: "/images/leisure/family-living.jpg",
    alt: "The family living room at Casa de Vidro.",
    label: "Family Living",
    caption: "Set beneath a double-height pitched roof, an intimate family lounge lit by sculptural pendants",
    ratio: "portrait",
    width: 2000,
    height: 3000,
  },
  {
    id: "leisure-open-terrace",
    src: "/images/leisure/open-terrace.jpg",
    alt: "The open terrace at Casa de Vidro.",
    label: "Open Terrace",
    caption: "Carved into the upper roofline, an open-air lounge built for lingering evenings",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "leisure-open-terrace-exterior",
    src: "/images/leisure/open-terrace-exterior.jpg",
    alt: "The open terrace seen from outside.",
    label: "Open Terrace — Exterior",
    caption: "Viewed from above, a private terrace tucked cleanly into the folded roof.",
    ratio: "landscape",
    width: 2000,
    height: 1391,
  },
];

export const spacePlates: Plate[] = [
  {
    id: "first-floor-master",
    src: "/images/rooms/first-floor-master.jpg",
    alt: "The first-floor master bedroom.",
    label: "First Floor Master",
    caption: "An expansive master suite with a private lounge and balcony.",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "second-floor-master",
    src: "/images/rooms/second-floor-master.jpg",
    alt: "The second-floor master bedroom.",
    label: "Second Floor Master",
    caption: "An elevated master suite set beneath sloped concrete.",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "first-floor-master-bathroom",
    src: "/images/rooms/first-floor-master-bathroom.jpg",
    alt: "The first-floor master bathroom.",
    label: "First Floor Master Bathroom",
    caption: "Ensuite bath and vanity.",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "second-floor-master-bathroom",
    src: "/images/rooms/second-floor-master-bathroom.jpg",
    alt: "The second-floor master bathroom.",
    label: "Second Floor Master Bathroom",
    caption: "An ensuite bath with a rain shower.",
    ratio: "portrait",
    width: 1333,
    height: 2000,
  },
  {
    id: "open-shower",
    src: "/images/rooms/open-shower.jpg",
    alt: "The open shower in the master bathroom.",
    label: "Open Shower",
    caption: "An open-to-sky shower grounded by river pebbles and textured terracotta.",
    ratio: "portrait",
    width: 1333,
    height: 2000,
  },
  {
    id: "open-jacuzzi",
    src: "/images/rooms/open-jacuzzi.jpg",
    alt: "The open jacuzzi at Casa de Vidro.",
    label: "Open Jacuzzi",
    caption: "A private open-air jacuzzi set beneath the sky.",
    ratio: "portrait",
    width: 1333,
    height: 2000,
  },
  {
    id: "first-floor-suite",
    src: "/images/rooms/first-floor-suite.jpg",
    alt: "The first-floor suite.",
    label: "First Floor Suite",
    caption: "An airy suite anchored by a suspended daybed.",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "suite-walk-in-wardrobe",
    src: "/images/rooms/suite-walk-in-wardrobe.jpg",
    alt: "The walk-in wardrobe in the first-floor suite.",
    label: "Suite Walk-in Wardrobe",
    caption: "A private dressing corridor.",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "suite-bathroom",
    src: "/images/rooms/suite-bathroom.jpg",
    alt: "The first-floor suite bathroom.",
    label: "Suite Bathroom",
    caption: "Ensuite bath and vanity.",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "guest-bedroom",
    src: "/images/rooms/guest-bedroom.jpg",
    alt: "The guest bedroom at Casa de Vidro.",
    label: "Guest Bedroom",
    caption: "A restful guest room with a rattan reading corner.",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "guest-bathroom",
    src: "/images/rooms/guest-bathroom.jpg",
    alt: "The guest bathroom.",
    label: "Guest Bathroom",
    caption: "A sunlit bath with a walk-in shower.",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "gf-room",
    src: "/images/rooms/gf-room.jpg",
    alt: "The ground-floor bedroom at Casa de Vidro.",
    label: "Ground Floor Room",
    caption: "Just off the main living pavilion, a sunlit ground-floor bedroom opening to the garden.",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "gf-room-dresser-study",
    src: "/images/rooms/gf-room-dresser-study.jpg",
    alt: "The ground-floor room with a dresser and study.",
    label: "GF Room — Dresser & Study",
    caption: "Tucked along the bedroom wall, a floating dresser and study.",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "gf-bathroom",
    src: "/images/rooms/gf-bathroom.jpg",
    alt: "The ground-floor bathroom.",
    label: "GF Bathroom",
    caption: "The ground-floor bath with a walk-in rain shower.",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
  {
    id: "leisure-gf-balcony",
    src: "/images/leisure/gf-balcony.jpg",
    alt: "The ground-floor balcony at Casa de Vidro.",
    label: "Ground Floor Balcony",
    caption: "Set along the garden edge, a private outdoor sit-out.",
    ratio: "landscape",
    width: 2000,
    height: 1333,
  },
];

export const record: { term: string; detail: string }[] = [
  { term: "Location", detail: "Siolim, Goa" },
  { term: "Land area", detail: "777 sqm" },
  { term: "Living area", detail: "8077 sqft" },
  { term: "Levels", detail: "Ground + 2" },
  { term: "Bedrooms", detail: "7 Bedrooms" },
  { term: "Bathrooms", detail: "7 Bathrooms" },
  { term: "Status", detail: "Ready to Move" },
  { term: "Asking Price", detail: "Price on Request" },
];

export type GallerySectionId =
  | "location"
  | "house"
  | "central-living"
  | "pool"
  | "leisure"
  | "spaces";

export type GalleryEntry = {
  sectionId: GallerySectionId;
  elementId: string;
  plates: Plate[];
};

export const galleryOrder: GalleryEntry[] = [
  { sectionId: "location", elementId: "location", plates: [mapPlate] },
  { sectionId: "house", elementId: "house", plates: housePlates },
  { sectionId: "central-living", elementId: "central-living", plates: centralLivingPlates },
  { sectionId: "pool", elementId: "pool", plates: poolPlates },
  { sectionId: "leisure", elementId: "leisure", plates: leisurePlates },
  { sectionId: "spaces", elementId: "spaces", plates: spacePlates },
];

export function getGlobalPlatesFlat(): Plate[] {
  return galleryOrder.flatMap((e) => e.plates);
}

export function getGlobalIndex(sectionId: GallerySectionId, localIndex: number): number {
  let offset = 0;
  for (const entry of galleryOrder) {
    if (entry.sectionId === sectionId) return offset + localIndex;
    offset += entry.plates.length;
  }
  return 0;
}

export type GlobalContext = {
  sectionId: GallerySectionId;
  elementId: string;
  localIndexInSection: number;
  plate: Plate;
  globalIndex: number;
};

export function getContextAtGlobalIndex(globalIndex: number): GlobalContext | null {
  let offset = 0;
  for (const entry of galleryOrder) {
    const len = entry.plates.length;
    if (globalIndex >= offset && globalIndex < offset + len) {
      const localIndexInSection = globalIndex - offset;
      return {
        sectionId: entry.sectionId,
        elementId: entry.elementId,
        localIndexInSection,
        plate: entry.plates[localIndexInSection],
        globalIndex,
      };
    }
    offset += len;
  }
  return null;
}

export function getMaxGlobalIndex(): number {
  return getGlobalPlatesFlat().length - 1;
}

export const nav = [
  { href: "#location", label: "Location" },
  { href: "#house", label: "The House" },
  { href: "#central-living", label: "Central Living" },
  { href: "#pool", label: "The Pool" },
  { href: "#leisure", label: "Gather & Unwind" },
  { href: "#spaces", label: "The Rooms" },
  { href: "#record", label: "Specifications" },
  { href: "#viewing", label: "Viewing" },
];

export const footerNote =
  "Every image is real — renders and photographs of the house as it stands.";
