import Image from "next/image";
import { site } from "@/content/site";
import { bio, education, exhibitions, facts, statement, values } from "@/content/about";
import { Reveal } from "./Reveal";
import { Globe, Instagram, ArrowUpRight } from "./icons";
import portrait from "@/assets/about/portrait.jpg";

export function About() {
  return (
    <section id="about" className="relative pb-24 pt-32 sm:pb-32 sm:pt-40">
      {/* Intro: portrait + biography */}
      <div className="container-x grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Reveal className="relative mx-auto w-full max-w-md lg:sticky lg:top-28 lg:max-w-none">
          <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-ink-2 shadow-2xl">
            <Image
              src={portrait}
              alt="Oluwafemi Akanmu seated in his studio in front of one of his portraits"
              fill
              sizes="(min-width:1024px) 40vw, 92vw"
              placeholder="blur"
              className="object-cover"
            />
            <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-ink/70 px-3 py-1.5 text-xs font-semibold backdrop-blur">
              <span className="size-2 rounded-full bg-ember" /> Ogbomoso, Nigeria
            </span>
          </div>
          <div className="absolute -bottom-10 -right-4 hidden w-36 overflow-hidden rounded-sm border-[6px] border-ink shadow-2xl sm:block lg:-right-8">
            <video
              className="aspect-[3/4] h-auto w-full object-cover"
              src="/media/studio.mp4"
              poster="/media/studio-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="none"
              aria-label="A work in progress on the easel in the artist’s studio"
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="eyebrow text-sky-bright">About the artist</p>
          <h1 className="mt-4 font-display text-[clamp(2.8rem,6vw,5rem)] leading-[0.95]">
            Oluwafemi <em className="text-brush">Akanmu</em>
          </h1>

          <dl className="mt-8 grid gap-4 border-y border-white/10 py-6 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.k}>
                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-canvas/45">{f.k}</dt>
                <dd className="mt-1 text-sm leading-snug text-canvas/85">{f.v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 space-y-5 text-lg leading-relaxed text-canvas/75">
            {bio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={site.links.instagram} target="_blank" rel="noopener" className="btn-ghost text-canvas">
              <Instagram /> {site.handle}
            </a>
            <a href={site.links.saatchi} target="_blank" rel="noopener" className="btn-ghost text-canvas">
              <Globe /> Saatchi Art <ArrowUpRight className="opacity-60" />
            </a>
          </div>
        </Reveal>
      </div>

      {/* Artist statement */}
      <div className="container-x mt-28 sm:mt-36">
        <Reveal className="relative overflow-hidden rounded-sm bg-ink-2 px-6 py-14 sm:px-12 lg:px-20 lg:py-20">
          <div aria-hidden className="absolute -right-20 -top-24 size-80 rounded-full bg-berry/20 blur-[100px]" />
          <div aria-hidden className="absolute -bottom-28 -left-10 size-80 rounded-full bg-sky/20 blur-[100px]" />
          <p className="eyebrow relative text-ember">Artist statement</p>
          <blockquote className="relative mt-6 max-w-4xl font-display text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.12]">
            “{statement.lead}”
          </blockquote>
          <div className="relative mt-10 grid gap-8 text-canvas/70 lg:grid-cols-2">
            {statement.body.map((p) => (
              <p key={p.slice(0, 24)} className="leading-relaxed">{p}</p>
            ))}
          </div>
          <p className="relative mt-8 max-w-2xl font-display text-xl italic text-canvas/85">
            {statement.closing}
          </p>
          <ul className="relative mt-10 flex flex-wrap gap-2" aria-label="Guiding values">
            {values.map((v) => (
              <li key={v} className="rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-canvas/75">
                {v}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* CV */}
      <div className="container-x mt-20 grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="eyebrow text-sky-bright">Education</p>
          <ul className="mt-6 space-y-6">
            {education.map((e) => (
              <li key={e.title} className="border-t border-white/10 pt-5">
                <p className="font-display text-2xl">{e.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-canvas/60">{e.place}</p>
              </li>
            ))}
          </ul>
          <p className="eyebrow mt-12 text-sky-bright">Recognition</p>
          <p className="mt-4 border-t border-white/10 pt-5 text-canvas/75">
            Featured in a curated collection on Saatchi Art.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <p className="eyebrow text-sky-bright">Selected exhibitions</p>
          <p className="mt-3 max-w-lg text-sm text-canvas/55">
            Shown in virtual and in-person exhibitions at home in Nigeria and overseas.
          </p>
          <ol className="mt-6">
            {exhibitions.map((x) => (
              <li
                key={x.title}
                className="grid grid-cols-[4rem_1fr] gap-4 border-t border-white/10 py-4 sm:grid-cols-[5rem_1fr]"
              >
                <span className="font-display text-xl text-ember">{x.year}</span>
                <span>
                  <span className="block text-canvas/90">{x.title}</span>
                  {x.where && <span className="block text-sm text-canvas/50">{x.where}</span>}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
