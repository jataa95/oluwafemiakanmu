"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { PRELOADED_KEY } from "@/lib/preloader";
import logo from "@/assets/logo.png";

/** Intro timeline (ms from the start of page load). The whole thing runs about 2 seconds. */
const LEAVE_AT_MS = 1250; // ring has painted in, name has settled
const EXIT_MS = 750; // curtain lifts

type Phase = "intro" | "leaving" | "done";

/**
 * A short, quiet intro on the first page load of a session: the logo's ring paints in with the
 * brush gradient, the name settles beneath it, then the ink curtain lifts to reveal the page.
 * An inline script in the layout sets html[data-preloaded] on repeat visits so it never shows.
 */
export function Preloader() {
  const [phase, setPhase] = useState<Phase>("intro");

  useEffect(() => {
    const root = document.documentElement;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    if (root.hasAttribute("data-preloaded")) {
      // Repeat visit: CSS already hides it; just unmount.
      later(() => setPhase("done"), 0);
    } else {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      later(() => {
        setPhase("leaving");
        root.removeAttribute("data-loading");
        try {
          sessionStorage.setItem(PRELOADED_KEY, "1");
        } catch {}
        later(() => setPhase("done"), reduced ? 50 : EXIT_MS);
        // Timed from navigation start (the CSS intro starts at first paint), so slower
        // hydration doesn't stretch the intro; always show at least a short beat.
      }, Math.max(reduced ? 150 : 350, (reduced ? 400 : LEAVE_AT_MS) - performance.now()));
    }

    return () => {
      timers.forEach(clearTimeout);
      root.removeAttribute("data-loading");
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div className="preloader fixed inset-0 z-[200]" data-phase={phase} role="status" aria-label={`${site.name}, loading`}>
      <div aria-hidden className="preloader-edge absolute inset-0 bg-brush" />
      <div className="preloader-panel absolute inset-0 overflow-hidden bg-ink">
        <div aria-hidden className="absolute left-1/2 top-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(49,153,197,0.14),rgba(194,40,90,0.08)_45%,transparent_70%)]" />

        <div className="preloader-content relative flex h-full flex-col items-center justify-center px-6">
          <div className="relative grid size-32 place-items-center">
            <svg viewBox="0 0 140 140" className="absolute inset-0 size-full -rotate-90" aria-hidden>
              <defs>
                <linearGradient id="preloader-brush" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3199c5" />
                  <stop offset="55%" stopColor="#ee6833" />
                  <stop offset="100%" stopColor="#c2285a" />
                </linearGradient>
              </defs>
              <circle cx="70" cy="70" r="66" fill="none" stroke="rgba(238,234,217,0.07)" strokeWidth="1" />
              <circle
                className="preloader-ring"
                cx="70"
                cy="70"
                r="66"
                fill="none"
                stroke="url(#preloader-brush)"
                strokeWidth="2"
                strokeLinecap="round"
                pathLength={1}
              />
            </svg>
            <Image src={logo} alt="" width={84} height={84} preload className="preloader-logo rounded-full" />
          </div>

          <p className="preloader-name mt-8 font-display text-[clamp(1.9rem,5vw,2.8rem)] leading-none tracking-[-0.01em]">
            Oluwafemi <em className="text-brush">Akanmu</em>
          </p>
          <span aria-hidden className="preloader-line mt-5 block h-px w-16 bg-brush" />
        </div>
      </div>
    </div>
  );
}
