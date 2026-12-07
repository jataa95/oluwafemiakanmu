import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtworkCard } from "@/components/ArtworkCard";
import { ArtworkViewer } from "@/components/ArtworkViewer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "@/components/icons";
import { site } from "@/content/site";
import { formatPrice, formatSize, series, statusLabel, works } from "@/content/works";
import { inquireHref, workHref } from "@/lib/links";

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

const find = (slug: string) => works.find((w) => w.slug === slug);

export async function generateMetadata(props: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const work = find(slug);
  if (!work) return {};
  const price = formatPrice(work);
  const description = `${work.statement ?? ""} ${work.medium}, ${formatSize(work)}${price ? `, ${price}` : ""}. By ${site.name}.`.trim();
  return {
    title: work.title,
    description,
    alternates: { canonical: workHref(work.slug) },
    openGraph: {
      title: `${work.title} by ${site.name}`,
      description,
      url: workHref(work.slug),
      images: [{ url: work.views[0].src.src, width: work.views[0].src.width, height: work.views[0].src.height, alt: work.views[0].alt }],
    },
    twitter: { card: "summary_large_image", images: [work.views[0].src.src] },
  };
}

export default async function WorkPage(props: PageProps<"/works/[slug]">) {
  const { slug } = await props.params;
  const work = find(slug);
  if (!work) notFound();

  const index = works.indexOf(work);
  const prev = works[(index - 1 + works.length) % works.length];
  const next = works[(index + 1) % works.length];
  const price = formatPrice(work);
  const isPrint = work.kind === "print";
  const related = [
    ...works.filter((w) => w.series === work.series && w.slug !== work.slug),
    ...works.filter((w) => w.series !== work.series),
  ].slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: work.title,
    url: `${site.url}${workHref(work.slug)}`,
    image: `${site.url}${work.views[0].src.src}`,
    description: work.statement,
    creator: { "@type": "Person", "@id": `${site.url}/#artist`, name: site.name },
    ...(work.year ? { dateCreated: String(work.year) } : {}),
    artMedium: work.medium,
    artform: "Painting",
    artworkSurface: "Canvas",
    width: { "@type": "Distance", name: `${work.size.w} in` },
    height: { "@type": "Distance", name: `${work.size.h} in` },
    ...(work.price
      ? {
          offers: {
            "@type": "Offer",
            price: work.price,
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: `${site.url}${workHref(work.slug)}`,
          },
        }
      : {}),
  };

  return (
    <>
      <ScrollToTop id={work.slug} focusId="work-title" />
      <section className="pb-20 pt-28 sm:pt-32">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center justify-between gap-4 text-sm text-canvas/55">
            <ol className="flex min-w-0 items-center gap-2">
              <li><Link href="/works" className="hover:text-canvas">Works</Link></li>
              <li aria-hidden>/</li>
              <li className="truncate text-canvas/80" aria-current="page">{work.title}</li>
            </ol>
            <div className="flex shrink-0 gap-2">
              <Link href={workHref(prev.slug)} scroll={false} aria-label={`Previous: ${prev.title}`} className="grid size-10 place-items-center rounded-full border border-white/15 transition hover:bg-white/10">
                <ChevronLeft />
              </Link>
              <Link href={workHref(next.slug)} scroll={false} aria-label={`Next: ${next.title}`} className="grid size-10 place-items-center rounded-full border border-white/15 transition hover:bg-white/10">
                <ChevronRight />
              </Link>
            </div>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <ArtworkViewer key={work.slug} views={work.views} title={work.title} />

            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow text-sky-bright">{series[work.series].title}</p>
              <h1 id="work-title" tabIndex={-1} className="mt-3 font-display outline-none text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[0.98]">{work.title}</h1>
              <p className="mt-2 font-display text-lg italic text-canvas/60">{site.name}, {site.country}</p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {price && <span className="text-3xl font-semibold">{price}</span>}
                <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-canvas/75">
                  {isPrint ? "Fine art print" : statusLabel[work.status]}
                </span>
              </div>

              {work.statement && <p className="mt-6 text-lg leading-relaxed text-canvas/75">{work.statement}</p>}

              <div className="mt-8 grid gap-3">
                <Link href={inquireHref(work.slug)} className="btn-primary w-full">
                  Inquire about this work <ArrowRight />
                </Link>
                <a href={site.links.saatchi} target="_blank" rel="noopener" className="btn-ghost w-full text-canvas">
                  {isPrint ? "Order a print on Saatchi Art" : "Buy on Saatchi Art"} <ArrowUpRight className="opacity-60" />
                </a>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-canvas/50">
                Inquire direct for availability, framing and a shipping quote, or check out on Saatchi
                Art with shipping included and 14-day returns.
              </p>

              <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm">
                <dt className="text-canvas/50">Medium</dt>
                <dd>{work.medium}</dd>
                <dt className="text-canvas/50">Size</dt>
                <dd>{formatSize(work)}</dd>
                {work.year && (
                  <>
                    <dt className="text-canvas/50">Year</dt>
                    <dd>{work.year}</dd>
                  </>
                )}
                {!isPrint && (
                  <>
                    <dt className="text-canvas/50">Edition</dt>
                    <dd>One of a kind, signed by the artist</dd>
                  </>
                )}
                <dt className="text-canvas/50">Shipping</dt>
                <dd>Rolled in a protective tube, worldwide</dd>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20 text-ink sm:py-24">
        <div className="container-x">
          <div className="mb-10 flex items-end justify-between gap-6">
            <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] leading-none">More works</h2>
            <Link href="/works" className="text-sm font-semibold underline decoration-ember decoration-2 underline-offset-[6px]">
              View all {works.length}
            </Link>
          </div>
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((w) => (
              <li key={w.slug}>
                <ArtworkCard work={w} compact />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
