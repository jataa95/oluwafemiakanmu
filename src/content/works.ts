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

export type SeriesId = "unspoken" | "embrace" | "archive";

export type ArtworkView = {
  src: StaticImageData;
  label: string;
  alt: string;
};

export type Artwork = {
  slug: string;
  title: string;
  series: SeriesId;
  year: number;
  medium: string;
  /** Width × height in inches */
  size: { w: number; h: number };
  /** Dominant ground colour of the canvas, used for UI accents */
  ground: string;
  /** Text colour that reads on `ground` */
  onGround: string;
  status: "available" | "inquire" | "collected";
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
    status: "inquire",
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
    status: "inquire",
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
    status: "inquire",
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
    status: "inquire",
    statement:
      "A sharp bob and a sculpted violet ruff frame a gaze that says everything without a word.",
    views: [
      { src: unspoken4, label: "Artwork", alt: "The Beauty of Unspoken Things IV: a portrait with a black bob and a pleated purple collar on a yellow ground" },
      { src: unspoken4Wall, label: "On the wall", alt: "The Beauty of Unspoken Things IV hanging on a white wall" },
      { src: unspoken4Studio, label: "In the studio", alt: "The Beauty of Unspoken Things IV photographed in the studio" },
    ],
  },
  {
    slug: "the-embrace",
    title: "The Embrace",
    series: "embrace",
    year: 2026,
    medium: "Acrylic & charcoal on canvas",
    size: { w: 36, h: 48 },
    ground: "#7A0F14",
    onGround: "#FFF1EA",
    status: "inquire",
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
    medium: "Charcoal & acrylic on canvas",
    size: { w: 36, h: 48 },
    ground: "#F2C81B",
    onGround: "#151515",
    status: "inquire",
    statement:
      "Tenderness in full colour: two figures lean into each other amid yellow rhythm and new leaves.",
    views: [
      { src: embrace2, label: "Artwork", alt: "The Embrace II: a young man cradling a pink-patterned figure against a yellow patterned background with green leaves" },
      { src: embrace2Framed, label: "Framed", alt: "The Embrace II shown in a black and gold frame" },
      { src: embrace2Wall, label: "On the wall", alt: "The Embrace II hanging on a wall" },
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
  return `${a.size.w} × ${a.size.h} in · ${cm(a.size.w)} × ${cm(a.size.h)} cm`;
}
