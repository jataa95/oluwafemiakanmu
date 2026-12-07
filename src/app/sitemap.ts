import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { works } from "@/content/works";
import { workHref } from "@/lib/links";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/works", "/series", "/about", "/collect", "/contact"].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const artworks = works.map((w) => ({
    url: `${site.url}${workHref(w.slug)}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
    images: [`${site.url}${w.views[0].src.src}`],
  }));
  return [...pages, ...artworks];
}
