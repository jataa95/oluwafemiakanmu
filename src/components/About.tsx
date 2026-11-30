import Image from "next/image";
import { site } from "@/content/site";
import { Reveal } from "./Reveal";
import { Globe, Instagram, ArrowUpRight } from "./icons";
import studioWork from "@/assets/works/unspoken-4-studio.jpg";

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container-x grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-ink-2 shadow-2xl">
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src="/media/studio.mp4"
              poster="/media/studio-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="A work in progress on the easel in the artist’s studio"
            />
            <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-ink/70 px-3 py-1.5 text-xs font-semibold backdrop-blur">
              <span className="size-2 animate-pulse rounded-full bg-berry" /> In the studio
            </span>
          </div>
          <div className="absolute -bottom-10 -left-6 hidden w-40 overflow-hidden rounded-sm border-[6px] border-ink shadow-2xl sm:block lg:-left-12">
            <Image
              src={studioWork}
              alt="The Beauty of Unspoken Things IV in the studio"
              sizes="10rem"
              placeholder="blur"
              className="h-auto w-full"
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="eyebrow text-sky-bright">About the artist</p>
          <h2 className="mt-4 font-display text-[clamp(2.6rem,5.5vw,4.6rem)] leading-[0.95]">
            Oluwafemi <em className="text-brush">Akanmu</em>
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-canvas/75">
            <p>
              Oluwafemi “Femi” Akanmu is a contemporary mixed-media artist from Nigeria whose
              practice explores African culture and identity. Working in charcoal and acrylic on
              canvas, he paints portraits that hold stillness and feeling in equal measure: faces
              that are intimate, dignified and quietly defiant.
            </p>
            <p>
              His signature surfaces, alive with rhythmic, hand-painted marks, turn each figure into
              a map of memory and belonging. Recent series such as{" "}
              <em className="text-canvas">The Beauty of Unspoken Things</em> and{" "}
              <em className="text-canvas">The Embrace</em> look at what we communicate without
              words: tenderness, acceptance and the desire to be truly seen.
            </p>
            <p>
              Femi’s work has been exhibited internationally, and his originals are available to
              collectors around the world.
            </p>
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
    </section>
  );
}
