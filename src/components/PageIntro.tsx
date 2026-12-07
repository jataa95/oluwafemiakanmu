import type { ReactNode } from "react";
import { MarkPattern } from "./MarkPattern";

/** Heading block at the top of interior pages; leaves room for the fixed header. */
export function PageIntro({
  eyebrow,
  title,
  children,
  aside,
  tone = "dark",
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <section
      data-tone={tone}
      className={`relative isolate overflow-hidden pb-14 pt-36 sm:pb-20 sm:pt-44 ${
        light ? "bg-canvas text-ink" : "grain"
      }`}
    >
      {!light && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-40 -top-20 size-[30rem] rounded-full bg-sky/15 blur-[120px]" />
          <div className="absolute -right-32 top-0 size-[26rem] rounded-full bg-berry/15 blur-[120px]" />
          <MarkPattern className="absolute inset-0 text-white opacity-[0.03]" seed={5} />
        </div>
      )}
      <div className="container-x flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <p className={`eyebrow animate-fade-up flex items-center gap-3 ${light ? "text-berry" : "text-canvas/65"}`}>
            <span className="h-px w-8 bg-brush" />
            {eyebrow}
          </p>
          <h1
            className="animate-fade-up mt-5 font-display text-[clamp(2.8rem,7vw,5.6rem)] leading-[0.94] tracking-[-0.01em]"
            style={{ animationDelay: "80ms" }}
          >
            {title}
          </h1>
          {children && (
            <div
              className={`animate-fade-up mt-6 max-w-xl text-lg leading-relaxed ${light ? "text-ink/65" : "text-canvas/70"}`}
              style={{ animationDelay: "160ms" }}
            >
              {children}
            </div>
          )}
        </div>
        {aside && (
          <div className="animate-fade-up" style={{ animationDelay: "220ms" }}>
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
