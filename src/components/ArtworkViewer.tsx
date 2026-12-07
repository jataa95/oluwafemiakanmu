"use client";

import Image from "next/image";
import { useState } from "react";
import type { ArtworkView } from "@/content/works";

/** Main image with thumbnails for an artwork's views (artwork, details, in-room). */
export function ArtworkViewer({ views, title }: { views: ArtworkView[]; title: string }) {
  const [i, setI] = useState(0);
  const v = views[i];
  return (
    <div>
      <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-sm bg-ink-2 p-4 sm:p-8">
        <div className="relative h-full w-full">
          <Image
            key={i}
            src={v.src}
            alt={v.alt}
            fill
            sizes="(min-width:1024px) 55vw, 100vw"
            quality={85}
            placeholder="blur"
            preload={i === 0}
            className="animate-fade-up object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
          />
        </div>
        <span className="absolute bottom-3 left-3 rounded-full bg-ink/70 px-3 py-1 text-xs text-canvas/80 backdrop-blur">
          {v.label}
        </span>
      </div>
      {views.length > 1 && (
        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto" role="group" aria-label={`Views of ${title}`}>
          {views.map((x, n) => (
            <button
              key={x.label}
              type="button"
              onClick={() => setI(n)}
              aria-pressed={i === n}
              aria-label={`Show ${x.label.toLowerCase()}`}
              className={`relative size-16 shrink-0 overflow-hidden rounded-sm ring-2 transition sm:size-20 ${
                i === n ? "ring-ember" : "ring-transparent opacity-55 hover:opacity-100"
              }`}
            >
              <Image src={x.src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
