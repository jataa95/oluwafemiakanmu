"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { Logo } from "./Logo";
import { Close, Menu } from "./icons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  // True when the page opens on a light (cream) section, so the transparent header needs dark text
  const [lightTop, setLightTop] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setLightTop(!!document.querySelector('main > [data-tone="light"]:first-child'));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);
  const onLight = lightTop && !scrolled && !open;

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-white/8 bg-ink/80 py-3 text-canvas backdrop-blur-xl"
          : `border-b border-transparent py-5 ${onLight ? "text-ink" : "text-canvas"}`
      }`}
    >
      <div className="container-x flex items-center justify-between gap-6">
        <Link href="/" aria-label="Oluwafemi Akanmu, home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`relative text-sm font-medium transition hover:opacity-100 ${
                isActive(n.href)
                  ? "after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-brush"
                  : "opacity-70"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
            Inquire to collect
          </Link>
          <button
            type="button"
            className={`grid size-11 place-items-center rounded-full border lg:hidden ${
              onLight ? "border-ink/20" : "border-white/15"
            }`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="container-x h-[calc(100dvh-4.5rem)] overflow-y-auto pb-10 pt-8 lg:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="animate-fade-up border-b border-white/10 py-5 font-display text-4xl"
          >
            Home
          </Link>
          {nav.map((n, i) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`animate-fade-up border-b border-white/10 py-5 font-display text-4xl ${
                isActive(n.href) ? "text-brush" : ""
              }`}
              style={{ animationDelay: `${(i + 1) * 60}ms` }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary mt-10 w-full">
          Inquire to collect
        </Link>
      </div>
    </header>
  );
}
