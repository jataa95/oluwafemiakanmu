import Image from "next/image";
import Link from "next/link";
import { inquireHref, workHref } from "@/lib/links";
import { works } from "@/content/works";
import { site } from "@/content/site";
import { MarkPattern } from "./MarkPattern";
import { ArrowRight } from "./icons";

const bySlug = (s: string) => works.find((w) => w.slug === s)!;

export function Hero() {
  const front = bySlug("the-beauty-of-unspoken-things-iv");
  const left = bySlug("the-beauty-of-unspoken-things-i");
  const right = bySlug("the-beauty-of-unspoken-things-ii");

  return (
    <section
      id="top"
      className="grain relative isolate overflow-hidden pb-20 pt-32 sm:pt-36 lg:min-h-[100svh] lg:pb-24 lg:pt-40"
    >
      {/* atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-10 size-[38rem] rounded-full bg-sky/20 blur-[120px]" />
        <div className="absolute -right-32 top-1/3 size-[34rem] rounded-full bg-ember/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 size-[28rem] rounded-full bg-berry/20 blur-[120px]" />
        <MarkPattern className="absolute inset-0 text-white opacity-[0.035]" seed={11} />
        {/* dark overlay: deepens the background so the copy and canvases stand out */}
        <div className="absolute inset-0 bg-ink/55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,transparent_0%,rgba(13,21,29,0.55)_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="container-x grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="max-w-2xl">
          <p className="eyebrow animate-fade-up flex items-center gap-3 text-canvas/70">
            <span className="h-px w-8 bg-brush" />
            {site.role} · {site.country}
          </p>

          <h1
            className="animate-fade-up mt-6 font-display text-[clamp(3rem,8.5vw,6.6rem)] leading-[0.92] tracking-[-0.02em]"
            style={{ animationDelay: "80ms" }}
          >
            Portraits of the <em className="text-brush pr-1">quiet power</em> in{" "}
            <span className="stroke-under">who we are.</span>
          </h1>

          <p
            className="animate-fade-up mt-7 max-w-xl text-lg leading-relaxed text-canvas/75"
            style={{ animationDelay: "160ms" }}
          >
            Original charcoal and acrylic paintings by Nigerian artist{" "}
            <strong className="font-semibold text-canvas">Oluwafemi Akanmu</strong>, exploring
            African culture, identity and intimacy through a rhythmic language of hand-painted marks.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "240ms" }}
          >
            <Link href="/works" className="btn-primary">
              Explore available works <ArrowRight />
            </Link>
            <Link href={inquireHref()} className="btn-ghost text-canvas">
              Inquire to collect
            </Link>
          </div>

          <ul
            className="animate-fade-up mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6 text-sm"
            style={{ animationDelay: "320ms" }}
          >
            {[
              ["Original", "One-of-one, signed canvases"],
              ["Worldwide", "Shipped safely in a tube"],
              ["Exhibited", "Internationally"],
            ].map(([k, v]) => (
              <li key={k}>
                <span className="block font-display text-2xl text-canvas">{k}</span>
                <span className="mt-1 block text-canvas/60">{v}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Canvas composition */}
        <div className="relative mx-auto aspect-[5/6] w-full max-w-[34rem]">
          <Link
            href={workHref(left.slug)}
            className="animate-float absolute left-0 top-[8%] w-[46%] [--r:-7deg]"
            style={{ animationDelay: "-2s" }}
            aria-label={left.title}
          >
            <Canvas src={left.views[0].src} alt={left.views[0].alt} sizes="(min-width:1024px) 16rem, 45vw" />
          </Link>
          <Link
            href={workHref(right.slug)}
            className="animate-float absolute right-0 top-[4%] w-[46%] [--r:6deg]"
            style={{ animationDelay: "-4s" }}
            aria-label={right.title}
          >
            <Canvas src={right.views[0].src} alt={right.views[0].alt} sizes="(min-width:1024px) 16rem, 45vw" />
          </Link>
          <Link
            href={workHref(front.slug)}
            className="animate-float absolute bottom-0 left-1/2 z-10 w-[58%] -translate-x-1/2 [--r:0deg]"
            aria-label={front.title}
          >
            <Canvas src={front.views[0].src} alt={front.views[0].alt} sizes="(min-width:1024px) 20rem, 58vw" preload />
          </Link>
          <p className="absolute -bottom-10 left-1/2 w-max -translate-x-1/2 text-xs tracking-wide text-canvas/50">
            <em className="font-display text-sm not-italic text-canvas/80">The Beauty of Unspoken Things</em>{" "}
            · 2026
          </p>
        </div>
      </div>
    </section>
  );
}

function Canvas({
  src,
  alt,
  sizes,
  preload,
}: {
  src: import("next/image").StaticImageData;
  alt: string;
  sizes: string;
  preload?: boolean;
}) {
  return (
    <span className="block overflow-hidden rounded-[3px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.75),0_0_0_1px_rgba(255,255,255,0.04)] transition duration-700 ease-[var(--ease-out-expo)] hover:scale-[1.03]">
      <Image
        src={src}
        alt={alt}
        sizes={sizes}
        placeholder="blur"
        preload={preload}
        className="h-auto w-full"
      />
    </span>
  );
}
