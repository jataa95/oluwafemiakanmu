import Image from "next/image";
import Link from "next/link";
import { workHref } from "@/lib/links";
import { works } from "@/content/works";
import { Reveal } from "./Reveal";
import { MarkPattern } from "./MarkPattern";

export function EmbraceFeature() {
  const one = works.find((w) => w.slug === "the-embrace")!;
  const two = works.find((w) => w.slug === "the-embrace-ii")!;
  return (
    <section id="embrace" className="relative isolate scroll-mt-20 overflow-hidden bg-[#2a0a10] py-24 sm:py-32">
      <MarkPattern className="absolute inset-0 -z-10 text-[#5a1119] opacity-60" seed={21} tile={320} strokeWidth={14} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#2a0a10]/40 via-transparent to-[#2a0a10]" />
      <div className="container-x grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <Reveal className="relative order-2 lg:order-1">
          <div className="grid grid-cols-[1.25fr_1fr] items-end gap-4 sm:gap-6">
            <Link href={workHref(one.slug)} className="group block overflow-hidden rounded-sm shadow-2xl">
              <Image
                src={one.views[0].src}
                alt={one.views[0].alt}
                sizes="(min-width:1024px) 30vw, 55vw"
                placeholder="blur"
                className="h-auto w-full transition duration-[1.2s] group-hover:scale-[1.03]"
              />
            </Link>
            <Link href={workHref(two.slug)} className="group mb-10 block overflow-hidden rounded-sm shadow-2xl">
              <Image
                src={two.views[0].src}
                alt={two.views[0].alt}
                sizes="(min-width:1024px) 24vw, 42vw"
                placeholder="blur"
                className="h-auto w-full transition duration-[1.2s] group-hover:scale-[1.03]"
              />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={100} className="order-1 lg:order-2">
          <p className="eyebrow text-ember">Series · 2026</p>
          <h2 className="mt-4 font-display text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.92]">
            The <em className="text-brush">Embrace</em>
          </h2>
          <p className="mt-6 max-w-md font-display text-2xl italic leading-snug text-canvas/90 sm:text-3xl">
            “A celebration of diversity, intimacy, and the universal desire to be seen, accepted,
            and loved.”
          </p>
          <p className="mt-6 max-w-md leading-relaxed text-canvas/70">
            Large-format works at 36 × 48 inches, painted in charcoal and acrylic. Presence pieces
            for a living room, a collector’s wall, or a space that needs warmth.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={workHref(one.slug)} className="btn-primary">View The Embrace</Link>
            <Link href={workHref(two.slug)} className="btn-ghost text-canvas">View The Embrace II</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
