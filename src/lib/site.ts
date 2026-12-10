export function assetPath(p: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "/casa-de-vidro-interactive";
  return `${base}${p}`;
}

export type Plate = {
  id: string;
  src: string;
  alt: string;
  label: string;
  caption?: string;
  ratio: string;
};

export const brand = {
  name: "Casa de Vidro",
  latin: "Casa de Vidro — Portuguese for “glass house”.",
  tagline:
    "A glass house wrapped in bright terracotta, lifted into the trees. An architectural statement in the heart of Goa.",
  cta: "Arrange a private viewing",
  email: "private@casadevidro.example",
  logo: {
    src: "/images/brand/casa-de-vidro-logo.png",
    alt: "Casa de Vidro",
    width: 1862,
    height: 845,
  },
  encantoLogo: {
    src: "/images/brand/encanto-homes-logo.png",
    alt: "Encanto Homes",
    width: 600,
    height: 430,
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
  line: "Light comes in through every wall. What you see from outside, you see from inside. Surrounded by nature. In the heart of Siolim.",
  author: "An art mansion"
};

export const housePlates: Plate[] = [
  {
    id: "exterior-2",
    src: "/images/exterior/exterior-wide.jpg",
    alt: "Wide view of the Casa de Vidro exterior showing the terracotta walls and glazing.",
    label: "The Mansion - An Origami Home",
    caption: "Terracotta holding glass above the garden & the pool",
    ratio: "wide",
  },
  {
    id: "exterior-balcao",
    src: "/images/exterior/entry-balcao.jpg",
    alt: "The balcao entry veranda at Casa de Vidro.",
    label: "The Balcão — Entry",
    caption: "The arrival veranda.",
    ratio: "landscape",
  },
  {
    id: "exterior-secondary",
    src: "/images/exterior/exterior-secondary.jpg",
    alt: "Secondary exterior view of Casa de Vidro against the greenery.",
    label: "The Exterior",
    caption: "Terracotta against the green.",
    ratio: "landscape",
  },
];

export const livingPlates: Plate[] = [
  {
    id: "living-1",
    src: "/images/living/living-1.jpg",
    alt: "Living room, portrait view.",
    label: "The Living Room - Splash Zone",
    caption: "The room that opens the house to the pool, merging two spaces into one.",
    ratio: "portrait",
  },
  {
    id: "living-2",
    src: "/images/living/living-2.jpg",
    alt: "Living room, wide view.",
    label: "The Living Room - A play of heights",
    caption: "Light tracked across the day, offering a beautiful passage of time",
    ratio: "landscape",
  },
  {
    id: "living-3",
    src: "/images/living/living-3.jpg",
    alt: "Living room open kitchen",
    label: "The Living Room - An open dining & living experience ",
    caption: "Nothing between inside and outside but glass.",
    ratio: "landscape",
  },
  {
    id: "pool-view",
    src: "/images/pool/pool-view.jpg",
    alt: "Living space seen toward the garden.",
    label: "The Living Space — Toward the Garden",
    caption: "The garden where you can relax & unwind.",
    ratio: "portrait",
  },
];

export const spacePlates: Plate[] = [
  {
    id: "den",
    src: "/images/interior/den.jpg",
    alt: "The den, a quiet room for reading.",
    label: "The Den",
    caption: "A quiet room for lounging overlooking the pool",
    ratio: "landscape",
  },
  {
    id: "family-living",
    src: "/images/interior/family-living.jpg",
    alt: "The family living room.",
    label: "Family Living",
    caption: "Where the house gathers.",
    ratio: "portrait",
  },
  {
    id: "master-1",
    src: "/images/interior/master-bedroom-1.jpg",
    alt: "The master bedroom, first view.",
    label: "Master Bedroom",
    caption: "The suite above the canopy.",
    ratio: "landscape",
  },
  {
    id: "master-2",
    src: "/images/interior/master-bedroom-2.jpg",
    alt: "The master bedroom, second view.",
    label: "Master Bedroom",
    caption: "Morning light, first thing.",
    ratio: "landscape",
  },
  {
    id: "terrace",
    src: "/images/interior/roof-top-terrace.jpg",
    alt: "The rooftop terrace.",
    label: "Roof Top Terrace",
    caption: "The house’s last room, open to the sky.",
    ratio: "landscape",
  },
  {
    id: "bath",
    src: "/images/interior/master-bath.jpg",
    alt: "The top-floor master bath.",
    label: "Top Floor Bath",
    caption: "Ample storage, luxurious fittings.",
    ratio: "portrait",
  },
];

export const sitePlates: Plate[] = [
  {
    id: "site-1",
    src: "/images/site/WhatsApp Image 2026-06-29 at 15.49.33 (1).jpeg",
    alt: "The house on its site, view one.",
    label: "The Site",
    caption: "The house as it stands.",
    ratio: "portrait",
  },
  {
    id: "site-2",
    src: "/images/site/WhatsApp Image 2026-06-29 at 15.49.34 (2).jpeg",
    alt: "The house on its site, view two.",
    label: "The Site",
    caption: "Set among the trees.",
    ratio: "portrait",
  },
  {
    id: "site-3",
    src: "/images/site/WhatsApp Image 2026-06-29 at 15.49.38 (2).jpeg",
    alt: "The house on its site, view three.",
    label: "The Site",
    caption: "Terracotta against the green.",
    ratio: "portrait",
  },
  {
    id: "site-4",
    src: "/images/site/WhatsApp Image 2026-06-29 at 15.49.40 (2).jpeg",
    alt: "The house on its site, view four.",
    label: "The Site",
    caption: "The approach.",
    ratio: "landscape",
  },
  {
    id: "site-5",
    src: "/images/site/WhatsApp Image 2026-06-29 at 15.49.40.jpeg",
    alt: "The house on its site, view five.",
    label: "The Site",
    caption: "Light on the facade.",
    ratio: "portrait",
  },
];

export const record: { term: string; detail: string }[] = [
  { term: "Location", detail: "Siolim, Goa" },
  { term: "Land area", detail: "777 sqm" },
  { term: "Living area", detail: "8077 sqft" },
  { term: "Levels", detail: "Ground + 2 Mansion" },
  { term: "Bedrooms", detail: "6 Bedrooms + 1 Den Room" },
  { term: "Bathrooms", detail: "7 Bathrooms" },
  { term: "Completion Date", detail: "September, 2026" },
  { term: "Asking Price", detail: "15.5 Cr" },
];

export const nav = [
  { href: "#house", label: "The House" },
  { href: "#gallery", label: "Gallery" },
  { href: "#spaces", label: "Spaces" },
  { href: "#site", label: "The Site" },
  { href: "#record", label: "The Record" },
  { href: "#viewing", label: "Viewing" },
];

export const footerNote =
  "Every image is real — renders and photographs of the house as it stands.";
