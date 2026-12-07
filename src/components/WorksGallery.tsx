"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { series, works, type SeriesId } from "@/content/works";
import { inquireHref } from "@/lib/links";
import { ArtworkCard } from "./ArtworkCard";

type Filter = "all" | SeriesId;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All works" },
  { id: "unspoken", label: series.unspoken.title },
  { id: "embrace", label: series.embrace.title },
  { id: "kinship", label: series.kinship.title },
  { id: "archive", label: series.archive.title },
];

/** The full, filterable catalogue on /works */
export function WorksGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const list = useMemo(
    () => (filter === "all" ? works : works.filter((w) => w.series === filter)),
    [filter],
  );

  return (
    <>
      <div
        role="tablist"
        aria-label="Filter works by series"
        className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {filters.map((f) => (
          <button
            key={f.id}
            role="tab"
            type="button"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
              filter === f.id
                ? "border-ink bg-ink text-canvas"
                : "border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink"
            }`}
          >
            {f.label}
            <span className="ml-1.5 opacity-50">
              {f.id === "all" ? works.length : works.filter((w) => w.series === f.id).length}
            </span>
          </button>
        ))}
      </div>

      <ul className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((w, i) => (
          <li key={w.slug} className="animate-fade-up" style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}>
            <ArtworkCard work={w} />
          </li>
        ))}
        {filter === "all" && (
          <li className="animate-fade-up sm:col-span-2 lg:col-span-3">
            <CommissionTile />
          </li>
        )}
      </ul>
    </>
  );
}

export function CommissionTile() {
  return (
    <div className="relative isolate flex h-full min-h-[18rem] flex-col justify-between gap-8 overflow-hidden rounded-sm bg-ink p-8 text-canvas sm:p-10 lg:flex-row lg:items-end">
      <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-ember/30 blur-[90px]" />
      <div aria-hidden className="absolute -bottom-24 left-10 -z-10 size-72 rounded-full bg-sky/25 blur-[90px]" />
      <div>
        <p className="eyebrow text-canvas/60">Commissions open</p>
        <h3 className="mt-4 max-w-md font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.98]">
          Looking for something <em className="text-brush">made for you?</em>
        </h3>
        <p className="mt-4 max-w-md leading-relaxed text-canvas/70">
          Commission an original portrait or a statement piece for your home, office or
          hospitality space, painted in Femi’s signature style.
        </p>
      </div>
      <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
        <Link href={inquireHref("commission")} className="btn-primary">
          Start a commission
        </Link>
        <Link href="/collect" className="btn-ghost text-canvas">How it works</Link>
      </div>
    </div>
  );
}

/** A compact strip of works for the homepage */
export function FeaturedWorks({ slugs }: { slugs: string[] }) {
  const picks = slugs.map((s) => works.find((w) => w.slug === s)!).filter(Boolean);
  return (
    <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {picks.map((w) => (
        <li key={w.slug}>
          <ArtworkCard work={w} compact />
        </li>
      ))}
    </ul>
  );
}
