import type { StaticImageData } from "next/image";

import unspoken1 from "@/assets/works/unspoken-1.jpg";
import unspoken1Wall from "@/assets/works/unspoken-1-wall.jpg";
import unspoken1Detail from "@/assets/works/unspoken-1-detail.jpg";
import unspoken2 from "@/assets/works/unspoken-2.jpg";
import unspoken2Wall from "@/assets/works/unspoken-2-wall.jpg";
import unspoken2Detail from "@/assets/works/unspoken-2-detail.jpg";
import unspoken2Detail2 from "@/assets/works/unspoken-2-detail-2.jpg";
import unspoken3 from "@/assets/works/unspoken-3.jpg";
import unspoken3Wall from "@/assets/works/unspoken-3-wall.jpg";
import unspoken4 from "@/assets/works/unspoken-4.jpg";
import unspoken4Wall from "@/assets/works/unspoken-4-wall.jpg";
import unspoken4Studio from "@/assets/works/unspoken-4-studio.jpg";
import embrace1 from "@/assets/works/embrace-1.jpg";
import embrace1Wall from "@/assets/works/embrace-1-wall.jpg";
import embrace1Process from "@/assets/works/embrace-1-process.jpg";
import embrace2 from "@/assets/works/embrace-2.jpg";
import embrace2Framed from "@/assets/works/embrace-2-framed.jpg";
import embrace2Wall from "@/assets/works/embrace-2-wall.jpg";
import loveWeShare from "@/assets/works/love-we-share.jpg";
import loveWeSharePacked from "@/assets/works/love-we-share-packed.jpg";
import unspoken5 from "@/assets/works/unspoken-5.jpg";
import unspoken5Wall from "@/assets/works/unspoken-5-wall.jpg";
import unspoken5Room from "@/assets/works/unspoken-5-room.jpg";
import unspoken6 from "@/assets/works/unspoken-6.jpg";
import unspoken6Wall from "@/assets/works/unspoken-6-wall.jpg";
import unspoken6Room from "@/assets/works/unspoken-6-room.jpg";
import unspoken6Detail from "@/assets/works/unspoken-6-detail.jpg";
import unspoken6Detail2 from "@/assets/works/unspoken-6-detail-2.jpg";
import unspoken6Studio from "@/assets/works/unspoken-6-studio.jpg";
import fathersBloom from "@/assets/works/fathers-bloom.jpg";
import weightOfLove from "@/assets/works/weight-of-love.jpg";
import twoVoices from "@/assets/works/two-voices.jpg";
import betweenErasure from "@/assets/works/between-erasure.jpg";
import betweenStillness from "@/assets/works/between-stillness.jpg";
import betweenStillnessWall from "@/assets/works/between-stillness-wall.jpg";

export type SeriesId = "unspoken" | "embrace" | "kinship" | "archive";

export type ArtworkView = {
  src: StaticImageData;
  label: string;
  alt: string;
};

export type Artwork = {
  slug: string;
  title: string;
  series: SeriesId;
  /** Year completed, when known */
  year?: number;
  medium: string;
  /** Width × height in inches */
  size: { w: number; h: number };
  /** Dominant ground colour of the canvas, used for UI accents */
  ground: string;
  /** Text colour that reads on `ground` */
  onGround: string;
  status: "available" | "inquire" | "collected";
  /** "print" = the original is not offered; fine-art prints are */
  kind?: "original" | "print";
  /** Listed price in USD (Saatchi Art listing). For prints, the starting price. */
  price?: number;
  statement?: string;
  views: ArtworkView[];
};

export const series: Record<
  SeriesId,
  { title: string; kicker: string; blurb: string }
> = {
  unspoken: {
    title: "The Beauty of Unspoken Things",
    kicker: "Series · 2026",
    blurb:
      "Not every story needs to be told aloud to be deeply understood. This series celebrates the quiet power of what remains unspoken.",
  },
  embrace: {
    title: "The Embrace",
    kicker: "Series · 2026",
    blurb:
      "Celebrating diversity, intimacy, and the universal desire to be seen, accepted, and loved.",
  },
  kinship: {
    title: "Kinship & Identity",
    kicker: "Mixed media · 2026",
    blurb:
      "Family, love and the dignity of Black identity: large figurative works drawn from African history, tradition and lived experience.",
  },
  archive: {
    title: "Earlier Works",
    kicker: "Archive",
    blurb:
      "Scenes of childhood, kinship and play, set against bold African pattern.",
  },
};

export const works: Artwork[] = [
  {
    slug: "the-beauty-of-unspoken-things-i",
    title: "The Beauty of Unspoken Things I",
    series: "unspoken",
    year: 2026,
    medium: "Acrylic on canvas",
    size: { w: 24, h: 36 },
    ground: "#1B2A6B",
    onGround: "#EEEAD9",
    status: "available",
    price: 2500,
    statement:
      "A figure turns upward in profile, wrapped in rhythmic white marks: calm, certain, and listening.",
    views: [
      { src: unspoken1, label: "Artwork", alt: "The Beauty of Unspoken Things I: a profile portrait covered in white patterned marks on a deep navy ground" },
      { src: unspoken1Wall, label: "On the wall", alt: "The Beauty of Unspoken Things I hanging on a white wall" },
      { src: unspoken1Detail, label: "Detail", alt: "Close-up detail of the patterned marks and face in The Beauty of Unspoken Things I" },
    ],
  },
  {
    slug: "the-beauty-of-unspoken-things-ii",
    title: "The Beauty of Unspoken Things II",
    series: "unspoken",
    year: 2026,
    medium: "Acrylic on canvas",
    size: { w: 24, h: 36 },
    ground: "#B3141B",
    onGround: "#FFF6EE",
    status: "available",
    price: 2500,
    statement:
      "Hands cradle a face beneath a sculpted, textured afro, set against a vivid red field.",
    views: [
      { src: unspoken2, label: "Artwork", alt: "The Beauty of Unspoken Things II: a portrait with hands on cheeks, a textured black afro and a red background" },
      { src: unspoken2Wall, label: "On the wall", alt: "The Beauty of Unspoken Things II hanging on a white wall" },
      { src: unspoken2Detail, label: "Detail", alt: "Close-up of the eyes and patterned skin in The Beauty of Unspoken Things II" },
      { src: unspoken2Detail2, label: "Texture", alt: "Close-up of the textured afro in The Beauty of Unspoken Things II" },
    ],
  },
  {
    slug: "the-beauty-of-unspoken-things-iii",
    title: "The Beauty of Unspoken Things III",
    series: "unspoken",
    year: 2026,
    medium: "Acrylic on canvas",
    size: { w: 24, h: 36 },
    ground: "#1F4FA6",
    onGround: "#EEEAD9",
    status: "available",
    price: 2500,
    statement:
      "Sculptural coiled hair, a red hoop and patterned wrapper, rendered in profile on cobalt blue.",
    views: [
      { src: unspoken3, label: "Artwork", alt: "The Beauty of Unspoken Things III: a profile portrait with coiled hair, red hoop earring and red patterned garment on blue" },
      { src: unspoken3Wall, label: "On the wall", alt: "The Beauty of Unspoken Things III hanging on a white wall" },
    ],
  },
  {
    slug: "the-beauty-of-unspoken-things-iv",
    title: "The Beauty of Unspoken Things IV",
    series: "unspoken",
    year: 2026,
    medium: "Acrylic on canvas",
    size: { w: 24, h: 36 },
    ground: "#E9A91B",
    onGround: "#151515",
    status: "available",
    price: 2500,
    statement:
      "A sharp bob and a sculpted violet ruff frame a gaze that says everything without a word.",
    views: [
      { src: unspoken4, label: "Artwork", alt: "The Beauty of Unspoken Things IV: a portrait with a black bob and a pleated purple collar on a yellow ground" },
      { src: unspoken4Wall, label: "On the wall", alt: "The Beauty of Unspoken Things IV hanging on a white wall" },
      { src: unspoken4Studio, label: "In the studio", alt: "The Beauty of Unspoken Things IV photographed in the studio" },
    ],
  },
  {
    slug: "the-beauty-of-unspoken-things-v",
    title: "The Beauty of Unspoken Things V",
    series: "unspoken",
    year: 2026,
    medium: "Acrylic on canvas",
    size: { w: 24, h: 36 },
    ground: "#2FB8B0",
    onGround: "#0D151D",
    status: "available",
    price: 2500,
    statement:
      "Looped, sculpted hair and a red polka-dot wrapper frame a direct, unhurried gaze on a turquoise field.",
    views: [
      { src: unspoken5, label: "Artwork", alt: "The Beauty of Unspoken Things V: a portrait with looped black hair, white patterned skin and a red polka-dot wrapper on turquoise" },
      { src: unspoken5Wall, label: "Above a desk", alt: "The Beauty of Unspoken Things V shown above a wooden desk" },
      { src: unspoken5Room, label: "In a living room", alt: "The Beauty of Unspoken Things V shown in a bright living room" },
    ],
  },
  {
    slug: "the-beauty-of-unspoken-things-vi",
    title: "The Beauty of Unspoken Things VI",
    series: "unspoken",
    year: 2026,
    medium: "Acrylic on canvas",
    size: { w: 24, h: 36 },
    ground: "#1E2A6E",
    onGround: "#EEEAD9",
    status: "available",
    price: 2500,
    statement:
      "Eyes closed beneath a crown of yellow roses, a face wrapped in white rhythm rests among deep green leaves.",
    views: [
      { src: unspoken6, label: "Artwork", alt: "The Beauty of Unspoken Things VI: a woman with closed eyes and white patterned skin, crowned with yellow roses among green leaves on navy" },
      { src: unspoken6Studio, label: "On the wall", alt: "The Beauty of Unspoken Things VI hanging on a white wall" },
      { src: unspoken6Detail, label: "Detail", alt: "Close-up of the face and roses in The Beauty of Unspoken Things VI" },
      { src: unspoken6Detail2, label: "Signature", alt: "Close-up of the patterned marks and the artist’s signature on The Beauty of Unspoken Things VI" },
      { src: unspoken6Wall, label: "Above a desk", alt: "The Beauty of Unspoken Things VI shown above a wooden desk" },
      { src: unspoken6Room, label: "In a living room", alt: "The Beauty of Unspoken Things VI shown in a bright living room" },
    ],
  },
  {
    slug: "the-embrace",
    title: "The Embrace",
    series: "embrace",
    year: 2026,
    medium: "Mixed media, acrylic on canvas",
    size: { w: 36, h: 48 },
    ground: "#7A0F14",
    onGround: "#FFF1EA",
    status: "available",
    price: 2900,
    statement:
      "The work celebrates diversity, intimacy, and the universal desire to be seen, accepted, and loved.",
    views: [
      { src: embrace1, label: "Artwork", alt: "The Embrace: a man held in a lavender-patterned embrace against a deep red patterned background" },
      { src: embrace1Wall, label: "On the wall", alt: "The Embrace hanging on a wall" },
      { src: embrace1Process, label: "In progress", alt: "The Embrace in progress, before the final patterning was applied" },
    ],
  },
  {
    slug: "the-embrace-ii",
    title: "The Embrace II",
    series: "embrace",
    year: 2026,
    medium: "Mixed media, acrylic on canvas",
    size: { w: 36, h: 48 },
    ground: "#F2C81B",
    onGround: "#151515",
    status: "available",
    price: 2900,
    statement:
      "Tenderness in full colour: two figures lean into each other amid yellow rhythm and new leaves.",
    views: [
      { src: embrace2, label: "Artwork", alt: "The Embrace II: a young man cradling a pink-patterned figure against a yellow patterned background with green leaves" },
      { src: embrace2Framed, label: "Framed", alt: "The Embrace II shown in a black and gold frame" },
      { src: embrace2Wall, label: "On the wall", alt: "The Embrace II hanging on a wall" },
    ],
  },
  {
    slug: "a-fathers-bloom",
    title: "A Father’s Bloom",
    series: "kinship",
    medium: "Mixed media, acrylic on canvas",
    size: { w: 36, h: 48 },
    ground: "#8E8AD8",
    onGround: "#0D151D",
    status: "available",
    price: 3000,
    statement:
      "A crowned father in a striped sash looks back over his shoulder, rising from a field of orange blooms.",
    views: [
      { src: fathersBloom, label: "Artwork", alt: "A Father’s Bloom: a crowned man in a red and blue striped sash among orange roses, on a lavender patterned ground" },
    ],
  },
  {
    slug: "the-weight-of-love",
    title: "The Weight of Love",
    series: "kinship",
    medium: "Mixed media, acrylic on canvas",
    size: { w: 36, h: 48 },
    ground: "#C97C7C",
    onGround: "#0D151D",
    status: "available",
    price: 3000,
    statement:
      "A mother in a blue crown and flowing green carries her child close, set against a wall of rose-pink symbols.",
    views: [
      { src: weightOfLove, label: "Artwork", alt: "The Weight of Love: a crowned mother in green holding a small child, on a pink patterned ground" },
    ],
  },
  {
    slug: "two-voices-one-body",
    title: "Two Voices, One Body",
    series: "kinship",
    medium: "Mixed media, acrylic on canvas",
    size: { w: 36, h: 40 },
    ground: "#C0262A",
    onGround: "#FFF1EA",
    status: "available",
    price: 2923,
    statement:
      "Two women with full afros meet face to face against a red grid of patterned script.",
    views: [
      { src: twoVoices, label: "Artwork", alt: "Two Voices, One Body: two women with afros, one in blue and one in gold, facing each other before a red patterned grid" },
    ],
  },
  {
    slug: "between-erasure-and-memory",
    title: "Between Erasure and Memory",
    series: "kinship",
    medium: "Mixed media, acrylic on canvas",
    size: { w: 36, h: 40 },
    ground: "#A5686B",
    onGround: "#FFF1EA",
    status: "available",
    price: 2923,
    statement:
      "One figure mirrored above and below, arms banded in coral pattern: what we hold on to, and what slips away.",
    views: [
      { src: betweenErasure, label: "Artwork", alt: "Between Erasure and Memory: a woman mirrored upside down, arms covered in coral and red patterns, on a mauve ground" },
    ],
  },
  {
    slug: "between-stillness-and-becoming",
    title: "Between Stillness and Becoming",
    series: "kinship",
    medium: "Fine art print on canvas",
    size: { w: 16, h: 16 },
    ground: "#5A64D0",
    onGround: "#EEEAD9",
    status: "available",
    kind: "print",
    price: 250,
    statement:
      "Two women lean into each other, eyes closed, among butterflies and wildflowers on a field of blue glyphs.",
    views: [
      { src: betweenStillness, label: "Artwork", alt: "Between Stillness and Becoming: two women in yellow and red dresses embracing among butterflies and flowers on a blue patterned ground" },
      { src: betweenStillnessWall, label: "On the wall", alt: "A print of Between Stillness and Becoming above a desk" },
    ],
  },
  {
    slug: "the-love-we-share",
    title: "The Love We Share",
    series: "archive",
    year: 2023,
    medium: "Charcoal & acrylic on canvas",
    size: { w: 36, h: 48 },
    ground: "#6CC51F",
    onGround: "#0E1A0A",
    status: "inquire",
    statement:
      "Two children on bicycles, sharing a moment of play before a field of African-inspired symbols.",
    views: [
      { src: loveWeShare, label: "Artwork", alt: "The Love We Share: two children on bicycles in front of a green patterned background" },
      { src: loveWeSharePacked, label: "Ready to ship", alt: "The Love We Share unstretched and wrapped, ready to be rolled for shipping" },
    ],
  },
];

export const statusLabel: Record<Artwork["status"], string> = {
  available: "Available",
  inquire: "Inquire to collect",
  collected: "In a private collection",
};

export function formatSize(a: Artwork) {
  const cm = (n: number) => Math.round(n * 2.54);
  const size = `${a.size.w} × ${a.size.h} in · ${cm(a.size.w)} × ${cm(a.size.h)} cm`;
  return a.kind === "print" ? `Prints from ${size}` : size;
}

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/** Display price, e.g. "$2,500" or "Prints from $250" */
export function formatPrice(a: Artwork) {
  if (a.price === undefined) return null;
  return a.kind === "print" ? `From ${usd.format(a.price)}` : usd.format(a.price);
}
