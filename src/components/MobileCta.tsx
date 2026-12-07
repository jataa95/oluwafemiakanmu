"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** A thumb-friendly call to action that appears on small screens after the hero. */
export function MobileCta() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  // Artwork pages have their own inquire button; the contact page is the destination
  const show = scrolled && pathname !== "/contact" && !pathname.startsWith("/works/");
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 p-3 transition duration-500 sm:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-ink/85 p-1.5 pl-5 shadow-2xl backdrop-blur-xl">
        <span className="flex-1 text-sm text-canvas/80">Originals available</span>
        <Link href="/contact" className="btn-primary !px-5 !py-3">Inquire</Link>
      </div>
    </div>
  );
}
