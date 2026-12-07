"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { PRELOADED_KEY } from "@/lib/preloader";
import logo from "@/assets/logo.png";

const MIN_MS = 1600; // never flash: let the intro breathe
const MAX_MS = 5000; // never block: give up waiting after this
const EXIT_MS = 1150; // curtain lift duration (incl. the trailing brush edge)

const RADIUS = 62;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

type Phase = "loading" | "leaving" | "done";

/**
 * Full-screen intro shown on the first page load of a session.
 * Progress follows real loading (fonts, images, window load) with a minimum and a maximum
 * duration, then an ink curtain lifts with a brush-gradient edge to reveal the page.
 * An inline script in the layout sets html[data-preloaded] on repeat visits so it never shows.
 */
export function Preloader() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [progress, setProgress] = useState(0);
  const shown = useRef(0);

  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const timers: number[] = [];

    // Repeat visit within the session: CSS already hides it, just unmount.
    if (root.hasAttribute("data-preloaded")) {
      raf = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(raf);
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let ready = false;

    const wait = (ms: number) => new Promise<void>((r) => timers.push(window.setTimeout(r, ms)));
    const windowLoaded = new Promise<void>((r) =>
      document.readyState === "complete" ? r() : window.addEventListener("load", () => r(), { once: true }),
    );
    Promise.race([
      Promise.all([document.fonts?.ready ?? Promise.resolve(), windowLoaded, wait(reduced ? 300 : MIN_MS)]),
      wait(MAX_MS),
    ]).then(() => {
      ready = true;
    });

    const finish = () => {
      setPhase("leaving");
      root.removeAttribute("data-loading");
      try {
        sessionStorage.setItem(PRELOADED_KEY, "1");
      } catch {}
      timers.push(window.setTimeout(() => setPhase("done"), reduced ? 50 : EXIT_MS));
    };

    const tick = (now: number) => {
      // Ease toward ~90% while loading (slowing as it approaches), then run to 100 once ready.
      const elapsed = now - start;
      const target = ready ? 100 : 90 * (1 - Math.exp(-elapsed / 900));
      const next = shown.current + (target - shown.current) * (ready ? 0.14 : 0.08);
      shown.current = ready && 100 - next < 0.5 ? 100 : next;
      setProgress(shown.current);
      if (shown.current >= 100) {
        timers.push(window.setTimeout(finish, reduced ? 0 : 280));
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      root.removeAttribute("data-loading");
    };
  }, []);

  if (phase === "done") return null;

  const pct = Math.round(progress);
  const letters = Array.from(site.name);

  return (
    <div
      className="preloader fixed inset-0 z-[200]"
      data-phase={phase}
      role="status"
      aria-live="polite"
      aria-label={phase === "loading" ? `Loading ${pct}%` : "Loaded"}
    >
      {/* Trailing brush-gradient edge, revealed as the ink curtain lifts */}
      <div aria-hidden className="preloader-edge absolute inset-0 bg-brush" />

      <div className="preloader-panel grain absolute inset-0 overflow-hidden bg-ink">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 top-1/4 size-[32rem] rounded-full bg-sky/15 blur-[120px]" />
          <div className="absolute -right-32 bottom-0 size-[30rem] rounded-full bg-berry/15 blur-[120px]" />
        </div>

        <div className="preloader-content relative flex h-full flex-col items-center justify-center px-6">
          {/* Logo inside a ring that paints in with progress */}
          <div className="preloader-mark relative grid size-[9.5rem] place-items-center">
            <svg viewBox="0 0 140 140" className="absolute inset-0 size-full -rotate-90" aria-hidden>
              <defs>
                <linearGradient id="preloader-brush" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3199c5" />
                  <stop offset="55%" stopColor="#ee6833" />
                  <stop offset="100%" stopColor="#c2285a" />
                </linearGradient>
              </defs>
              <circle cx="70" cy="70" r={RADIUS} fill="none" stroke="rgba(238,234,217,0.08)" strokeWidth="1.5" />
              <circle
                cx="70"
                cy="70"
                r={RADIUS}
                fill="none"
                stroke="url(#preloader-brush)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE * (1 - progress / 100)}
              />
            </svg>
            <Image
              src={logo}
              alt=""
              width={88}
              height={88}
              preload
              className="rounded-full ring-1 ring-white/10"
            />
          </div>

          {/* Name rises in letter by letter */}
          <p className="mt-10 overflow-hidden pb-2 text-center font-display text-[clamp(2.2rem,6vw,3.8rem)] leading-none tracking-[-0.01em]">
            <span className="sr-only">{site.name}</span>
            <span aria-hidden>
              {letters.map((ch, i) => (
                <span
                  key={i}
                  className="preloader-letter inline-block"
                  style={{ animationDelay: `${250 + i * 38}ms` }}
                >
                  {ch === " " ? " " : ch}
                </span>
              ))}
            </span>
          </p>
          <p
            className="preloader-sub eyebrow mt-5 flex items-center gap-3 text-canvas/55"
            style={{ animationDelay: `${300 + letters.length * 38}ms` }}
          >
            <span className="h-px w-6 bg-brush" />
            {site.role}
            <span className="h-px w-6 bg-brush" />
          </p>
        </div>

        {/* Counter and caption */}
        <div className="preloader-content absolute inset-x-0 bottom-0">
          <div className="container-x flex items-end justify-between gap-6 pb-7 sm:pb-9">
            <span aria-hidden className="font-display text-[clamp(3.5rem,9vw,6.5rem)] leading-[0.8] tabular-nums text-canvas">
              {String(pct).padStart(3, "0")}
            </span>
            <span className="max-w-[12rem] pb-1 text-right text-xs uppercase leading-relaxed tracking-[0.2em] text-canvas/45">
              Preparing the studio
            </span>
          </div>
          <div className="h-[2px] w-full bg-white/5">
            <div
              className="h-full origin-left bg-brush"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
