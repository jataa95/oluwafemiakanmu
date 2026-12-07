"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { formatPrice, formatSize, series, statusLabel, works, type Artwork, type SeriesId } from "@/content/works";
import { site } from "@/content/site";
import { requestInquiry } from "@/lib/inquire";
import { ArrowUpRight, ChevronLeft, ChevronRight, Close } from "./icons";

type Filter = "all" | SeriesId;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All works" },
  { id: "unspoken", label: series.unspoken.title },
  { id: "embrace", label: series.embrace.title },
  { id: "kinship", label: series.kinship.title },
  { id: "archive", label: series.archive.title },
];

export function WorksGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<number | null>(null);

  const list = useMemo(
    () => (filter === "all" ? works : works.filter((w) => w.series === filter)),
    [filter],
  );

  // Open the lightbox when the URL hash names a work (e.g. from the hero or a shared link)
  useEffect(() => {
    const openFromHash = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1));
      const i = works.findIndex((w) => w.slug === slug);
      if (i >= 0) {
        setFilter("all");
        setActive(i);
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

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
          </button>
        ))}
      </div>

      <ul className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((w, i) => (
          <li
            key={w.slug}
            id={w.slug}
            className="animate-fade-up scroll-mt-28"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <ArtworkCard
              work={w}
              onOpen={() => setActive(works.indexOf(w))}
            />
          </li>
        ))}
        {filter === "all" && (
          <li className="animate-fade-up sm:col-span-2 lg:col-span-3" style={{ animationDelay: `${list.length * 70}ms` }}>
            <CommissionTile />
          </li>
        )}
      </ul>

      <Lightbox index={active} onIndex={setActive} />
    </>
  );
}

function CommissionTile() {
  return (
    <div className="relative isolate flex h-full min-h-[22rem] flex-col justify-between overflow-hidden rounded-sm bg-ink p-8 text-canvas sm:p-10">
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
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={() => requestInquiry("commission")} className="btn-primary">
          Start a commission
        </button>
        <a href="#collect" className="btn-ghost text-canvas">How it works</a>
      </div>
    </div>
  );
}

function ArtworkCard({ work, onOpen }: { work: Artwork; onOpen: () => void }) {
  const hover = work.views[1];
  return (
    <article className="group">
      <button
        type="button"
        onClick={onOpen}
        className="relative block w-full overflow-hidden rounded-sm bg-canvas-2 text-left shadow-[0_30px_60px_-30px_rgba(13,21,29,0.55)]"
        aria-label={`View ${work.title}`}
      >
        <div className="relative aspect-[4/5]">
          <Image
            src={work.views[0].src}
            alt={work.views[0].alt}
            fill
            sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw"
            placeholder="blur"
            className="object-cover transition duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
          />
          {hover && (
            <Image
              src={hover.src}
              alt=""
              fill
              sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw"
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
      </button>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-[1.65rem] leading-tight text-ink">{work.title}</h3>
          <p className="mt-1.5 text-sm text-ink/60">
            {work.medium}
            {work.year ? ` · ${work.year}` : ""}
          </p>
          <p className="text-sm text-ink/60">{formatSize(work)}</p>
          {formatPrice(work) && (
            <p className="mt-2 text-base font-semibold text-ink">{formatPrice(work)}</p>
          )}
        </div>
        <span
          aria-hidden
          className="mt-2 size-4 shrink-0 rounded-full ring-1 ring-ink/10"
          style={{ background: work.ground }}
        />
      </div>
      <div className="mt-4 flex gap-5 text-sm font-semibold">
        <button
          type="button"
          onClick={() => requestInquiry(work.slug)}
          className="text-ink underline decoration-ember decoration-2 underline-offset-[6px] transition hover:decoration-berry"
        >
          Inquire about this work
        </button>
        <button type="button" onClick={onOpen} className="text-ink/60 transition hover:text-ink">
          View details
        </button>
      </div>
    </article>
  );
}

function Lightbox({ index, onIndex }: { index: number | null; onIndex: (i: number | null) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  // The selected view resets whenever a different work is shown
  const [viewState, setViewState] = useState({ index, view: 0 });
  const view = viewState.index === index ? viewState.view : 0;
  const setView = (v: number) => setViewState({ index, view: v });
  const work = index === null ? null : works[index];

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (work && !d.open) d.showModal();
    if (!work && d.open) d.close();
  }, [work]);

  const close = useCallback(() => {
    onIndex(null);
    if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
  }, [onIndex]);

  const step = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onIndex((index + dir + works.length) % works.length);
    },
    [index, onIndex],
  );

  useEffect(() => {
    if (!work) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [work, step]);

  return (
    <dialog
      ref={ref}
      onClose={close}
      onClick={(e) => e.target === ref.current && close()}
      aria-label={work?.title}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-canvas"
    >
      {work && (
        <div className="flex h-full flex-col lg:flex-row">
          {/* Image stage */}
          <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center p-4 pt-16 sm:p-8 lg:p-12">
            <div className="relative h-full w-full">
              <Image
                key={`${work.slug}-${view}`}
                src={work.views[view].src}
                alt={work.views[view].alt}
                fill
                sizes="(min-width:1024px) 65vw, 100vw"
                quality={85}
                placeholder="blur"
                className="animate-fade-up object-contain"
              />
            </div>
            {work.views.length > 1 && (
              <div className="mt-4 flex gap-2" role="group" aria-label="Views">
                {work.views.map((v, i) => (
                  <button
                    key={v.label}
                    type="button"
                    onClick={() => setView(i)}
                    aria-pressed={view === i}
                    className={`relative size-14 overflow-hidden rounded-sm ring-2 transition sm:size-16 ${
                      view === i ? "ring-ember" : "ring-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image src={v.src} alt={v.label} fill sizes="64px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous work"
              className="absolute left-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink/60 backdrop-blur transition hover:bg-ink sm:grid"
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next work"
              className="absolute right-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink/60 backdrop-blur transition hover:bg-ink sm:grid lg:right-6"
            >
              <ChevronRight />
            </button>
          </div>

          {/* Details panel */}
          <aside className="relative max-h-[46dvh] shrink-0 overflow-y-auto border-t border-white/10 bg-ink px-6 py-7 sm:px-8 lg:max-h-none lg:w-[26rem] lg:border-l lg:border-t-0 lg:px-10 lg:py-16">
            <p className="eyebrow text-canvas/60">{series[work.series].title}</p>
            <h2 className="mt-3 font-display text-4xl leading-tight">{work.title}</h2>
            {work.statement && (
              <p className="mt-4 leading-relaxed text-canvas/75">{work.statement}</p>
            )}
            <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm">
              <dt className="text-canvas/50">Medium</dt>
              <dd>{work.medium}</dd>
              <dt className="text-canvas/50">Size</dt>
              <dd>{formatSize(work)}</dd>
              {work.year && (
                <>
                  <dt className="text-canvas/50">Year</dt>
                  <dd>{work.year}</dd>
                </>
              )}
              {work.kind !== "print" && (
                <>
                  <dt className="text-canvas/50">Edition</dt>
                  <dd>One of a kind, signed by the artist</dd>
                </>
              )}
              <dt className="text-canvas/50">Shipping</dt>
              <dd>Rolled in a protective tube, worldwide</dd>
              {formatPrice(work) && (
                <>
                  <dt className="text-canvas/50">Price</dt>
                  <dd className="font-semibold text-canvas">{formatPrice(work)}</dd>
                </>
              )}
            </dl>
            <button
              type="button"
              className="btn-primary mt-8 w-full"
              onClick={() => {
                const slug = work.slug;
                close();
                setTimeout(() => requestInquiry(slug), 60);
              }}
            >
              Inquire about this work
            </button>
            <a
              href={site.links.saatchi}
              target="_blank"
              rel="noopener"
              className="btn-ghost mt-3 w-full text-canvas"
            >
              {work.kind === "print" ? "Order a print on Saatchi Art" : "Buy on Saatchi Art"}
              <ArrowUpRight className="opacity-60" />
            </a>
            <p className="mt-3 text-center text-xs leading-relaxed text-canvas/50">
              Inquire direct for availability, framing and a shipping quote, or check out
              securely on Saatchi Art with shipping included and 14-day returns.
            </p>
          </aside>

          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full border border-white/15 bg-ink/70 backdrop-blur transition hover:bg-ink"
          >
            <Close />
          </button>
        </div>
      )}
    </dialog>
  );
}
