import Image from "next/image";
import Link from "next/link";
import { formatPrice, formatSize, statusLabel, type Artwork } from "@/content/works";
import { workHref } from "@/lib/links";
import { ArrowUpRight } from "./icons";

/** A single artwork tile that links to the artwork's own page. */
export function ArtworkCard({ work, compact = false }: { work: Artwork; compact?: boolean }) {
  const hover = work.views[1];
  const price = formatPrice(work);
  return (
    <Link href={workHref(work.slug)} scroll={false} className="group block" aria-label={`${work.title}, view details`}>
      <div className="relative overflow-hidden rounded-sm bg-canvas-2 shadow-[0_30px_60px_-30px_rgba(13,21,29,0.55)]">
        <div className="relative aspect-[4/5]">
          <Image
            src={work.views[0].src}
            alt={work.views[0].alt}
            fill
            sizes={compact ? "(min-width:1024px) 22vw, (min-width:640px) 45vw, 92vw" : "(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw"}
            placeholder="blur"
            className="object-cover transition duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
          />
          {hover && (
            <Image
              src={hover.src}
              alt=""
              fill
              sizes={compact ? "22vw" : "30vw"}
              className="object-cover opacity-0 transition duration-700 group-hover:opacity-100"
            />
          )}
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur">
          {work.kind === "print" ? "Fine art print" : statusLabel[work.status]}
        </span>
        <span className="absolute bottom-3 right-3 grid size-11 translate-y-2 place-items-center rounded-full bg-ink text-canvas opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight />
        </span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className={`font-display leading-tight text-ink ${compact ? "text-[1.4rem]" : "text-[1.65rem]"}`}>
            {work.title}
          </h3>
          {!compact && (
            <p className="mt-1.5 text-sm text-ink/60">
              {work.medium}
              {work.year ? ` · ${work.year}` : ""}
            </p>
          )}
          <p className="mt-1 text-sm text-ink/60">{formatSize(work)}</p>
        </div>
        {price && <p className="shrink-0 pt-1 text-base font-semibold text-ink">{price}</p>}
      </div>
    </Link>
  );
}
