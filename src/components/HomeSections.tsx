import Image from "next/image";
import Link from "next/link";
import { statement } from "@/content/about";
import { series, works, type SeriesId } from "@/content/works";
import { inquireHref } from "@/lib/links";
import { FeaturedWorks } from "./WorksGallery";
import { Reveal } from "./Reveal";
import { ArrowRight } from "./icons";
import portrait from "@/assets/about/portrait.jpg";

/** Homepage: a short, curated selection that leads to /works */
export function HomeWorks() {
  return (
    <section className="bg-canvas py-24 text-ink sm:py-28">
      <div className="container-x">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow text-berry">New &amp; available</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95]">
              One of one. <em>Made by hand.</em>
            </h2>
          </div>
          <Link href="/works" className="btn-dark shrink-0 self-start sm:self-auto">
            View all {works.length} works <ArrowRight />
          </Link>
        </Reveal>
        <FeaturedWorks
          slugs={[
            "the-beauty-of-unspoken-things-vi",
            "a-fathers-bloom",
            "the-embrace-ii",
            "two-voices-one-body",
          ]}
        />
      </div>
    </section>
  );
}

const covers: { id: Exclude<SeriesId, "archive">; slug: string }[] = [
  { id: "unspoken", slug: "the-beauty-of-unspoken-things-iii" },
  { id: "embrace", slug: "the-embrace" },
  { id: "kinship", slug: "the-weight-of-love" },
];

/** Homepage: the three series as large, simple entry points */
export function HomeSeries() {
  return (
    <section className="py-24 sm:py-28">
      <div className="container-x">
        <Reveal className="mb-12 max-w-2xl">
          <p className="eyebrow text-sky-bright">Series</p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95]">
            Three stories, <em className="text-brush">one language.</em>
          </h2>
        </Reveal>
        <ul className="grid gap-5 md:grid-cols-3">
          {covers.map((c, i) => {
            const w = works.find((x) => x.slug === c.slug)!;
            const count = works.filter((x) => x.series === c.id).length;
            return (
              <Reveal as="li" key={c.id} delay={i * 90}>
                <Link
                  href={`/series#${c.id}`}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-sm"
                >
                  <Image
                    src={w.views[0].src}
                    alt=""
                    fill
                    sizes="(min-width:768px) 32vw, 92vw"
                    placeholder="blur"
                    className="object-cover transition duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-canvas/60">
                      {count} works
                    </p>
                    <h3 className="mt-2 font-display text-3xl leading-tight">{series[c.id].title}</h3>
                    <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-canvas/80 transition group-hover:gap-3 group-hover:text-canvas">
                      Explore <ArrowRight />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Homepage: a short introduction that leads to /about */
export function HomeAbout() {
  return (
    <section className="bg-ink-2 py-24 sm:py-28">
      <div className="container-x grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-sm md:max-w-none">
          <div className="relative aspect-[3/4] overflow-hidden rounded-sm shadow-2xl">
            <Image
              src={portrait}
              alt="Oluwafemi Akanmu in his studio"
              fill
              sizes="(min-width:768px) 35vw, 92vw"
              placeholder="blur"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={100}>
          <p className="eyebrow text-ember">Meet the artist</p>
          <blockquote className="mt-6 font-display text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.1]">
            “{statement.lead}”
          </blockquote>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-canvas/70">
            Born in 1994 in Ogbomoso, Nigeria, Oluwafemi Akanmu trained in Fine and Applied Arts and
            has exhibited in Nigeria and abroad since 2022.
          </p>
          <Link href="/about" className="btn-ghost mt-8 text-canvas">
            Read his story <ArrowRight />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/** Homepage: closing call to action */
export function HomeCta() {
  return (
    <section className="relative isolate overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -right-40 top-0 size-[32rem] rounded-full bg-berry/20 blur-[130px]" />
        <div className="absolute -left-40 bottom-0 size-[28rem] rounded-full bg-sky/15 blur-[130px]" />
      </div>
      <Reveal className="container-x text-center">
        <p className="eyebrow text-sky-bright">Collect or commission</p>
        <h2 className="mx-auto mt-4 max-w-3xl font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.95]">
          Bring a piece <em className="text-brush">home.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-canvas/70">
          Signed originals, shipped worldwide in a protective tube. Ask about a work or start a
          commission and get a personal reply from the studio.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={inquireHref()} className="btn-primary">
            Inquire to collect <ArrowRight />
          </Link>
          <Link href={inquireHref("commission")} className="btn-ghost text-canvas">
            Start a commission
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
