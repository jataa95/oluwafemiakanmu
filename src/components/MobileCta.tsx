"use client";

import { useEffect, useState } from "react";

/** A thumb-friendly call to action that appears on small screens after the hero. */
export function MobileCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const inquire = document.getElementById("inquire");
      const pastHero = window.scrollY > window.innerHeight * 0.8;
      const atForm = inquire ? inquire.getBoundingClientRect().top < window.innerHeight * 0.9 : false;
      setShow(pastHero && !atForm);
    };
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
        <a href="#inquire" className="btn-primary !px-5 !py-3">Inquire</a>
      </div>
    </div>
  );
}
