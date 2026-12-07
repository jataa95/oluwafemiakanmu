import Image from "next/image";
import Link from "next/link";
import { workHref } from "@/lib/links";
import { series, works } from "@/content/works";
import { ArtworkCard } from "./ArtworkCard";
import { Reveal } from "./Reveal";
import { MarkPattern } from "./MarkPattern";
import detail from "@/assets/works/unspoken-2-detail.jpg";
import embraceProcess from "@/assets/works/embrace-1-process.jpg";

export function UnspokenSeries() {
  const set = works.filter((w) => w.series === "unspoken");
  return (
    <section id="unspoken" className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow text-sky-bright">{series.unspoken.kicker}</p>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.95]">
              The Beauty of <em className="text-brush">Unspoken</em> Things
            </h2>
          </div>
          <blockquote className="max-w-md border-l-2 border-ember pl-6 text-lg leading-relaxed text-canvas/80 lg:justify-self-end">
            “Not every story needs to be told aloud to be deeply understood. This work celebrates
            the quiet power of what remains unspoken.”
            <footer className="mt-3 text-sm text-canvas/50">Oluwafemi Akanmu</footer>
          </blockquote>
        </Reveal>
      </div>

      <div className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 sm:px-6 lg:px-10 xl:justify-center">
        {set.map((w, i) => (
          <Reveal key={w.slug} delay={i * 90} className="snap-start">
            <Link
              href={workHref(w.slug)}
              className="group relative block w-[72vw] max-w-[19rem] overflow-hidden rounded-sm p-4 pb-5 transition duration-500 hover:-translate-y-1.5 sm:w-[19rem]"
              style={{ background: w.ground, color: w.onGround }}
            >
              <div className="relative aspect-[2/3] overflow-hidden rounded-[2px] shadow-2xl">
                <Image
                  src={w.views[0].src}
                  alt={w.views[0].alt}
                  fill
                  sizes="19rem"
                  placeholder="blur"
                  className="object-cover transition duration-[1.2s] group-hover:scale-105"
                />
              </div>
              <p className="mt-4 font-display text-2xl">
                {w.title.split(" ").pop()}
                <span className="ml-2 align-middle text-xs font-sans font-semibold uppercase tracking-[0.18em] opacity-70">
                  {w.size.w}×{w.size.h} in
                </span>
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function MarkLanguage() {
  return (
    <section className="relative overflow-hidden bg-paper py-24 text-ink sm:py-32">
      <MarkPattern className="absolute inset-0 text-ink opacity-[0.025]" seed={3} />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-[0_40px_80px_-30px_rgba(13,21,29,0.6)]">
            <Image
              src={detail}
              alt="Close-up of hand-painted white marks wrapping a face in The Beauty of Unspoken Things II"
              fill
              sizes="(min-width:1024px) 45vw, 92vw"
              placeholder="blur"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden w-44 overflow-hidden rounded-sm border-[6px] border-paper shadow-xl sm:block lg:-right-10">
            <Image
              src={embraceProcess}
              alt="The Embrace during the painting process, before its patterning"
              sizes="11rem"
              placeholder="blur"
              className="h-auto w-full"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="eyebrow text-berry">The signature</p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.98]">
            A language written in <em>marks</em>, not words.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/75">
            Each portrait pairs a carefully rendered, realistic face with rhythmic hand-painted marks,
            applied stroke by stroke, that read like skin, script and textile all at once. Up close the surface is tactile and alive; from across the room it resolves into
            a single, steady gaze.
          </p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              ["Realism", "faces rendered with quiet precision"],
              ["Rhythm", "marks that wrap the figure like a second skin"],
              ["Colour", "bold grounds that let every gaze glow"],
            ].map(([k, v]) => (
              <li key={k} className="border-t border-ink/15 pt-4">
                <span className="font-display text-2xl">{k}</span>
                <span className="mt-1 block text-sm text-ink/60">{v}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function KinshipSeries() {
  const set = works.filter((w) => w.series === "kinship");
  return (
    <section id="kinship" className="scroll-mt-20 bg-canvas py-24 text-ink sm:py-32">
      <div className="container-x">
        <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow text-berry">{series.kinship.kicker}</p>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.95]">
              Kinship &amp; <em>Identity</em>
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-ink/65 lg:justify-self-end">
            {series.kinship.blurb}
          </p>
        </Reveal>
        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {set.map((w) => (
            <li key={w.slug}>
              <ArtworkCard work={w} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
