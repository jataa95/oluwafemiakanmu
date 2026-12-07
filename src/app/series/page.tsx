import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { EmbraceFeature } from "@/components/Embrace";
import { KinshipSeries, MarkLanguage, UnspokenSeries } from "@/components/Series";
import { series } from "@/content/works";

export const metadata: Metadata = {
  title: "Series",
  description:
    "The Beauty of Unspoken Things, The Embrace and Kinship & Identity: the series and signature mark language of Oluwafemi Akanmu.",
  alternates: { canonical: "/series" },
};

const jump = [
  { id: "unspoken", label: series.unspoken.title },
  { id: "embrace", label: series.embrace.title },
  { id: "kinship", label: series.kinship.title },
];

export default function SeriesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Series"
        title={<>Bodies of work, <em className="text-brush">one language.</em></>}
        aside={
          <ul className="flex flex-wrap gap-2 lg:max-w-sm lg:justify-end">
            {jump.map((j) => (
              <li key={j.id}>
                <Link href={`#${j.id}`} className="inline-block rounded-full border border-white/15 px-4 py-2 text-sm text-canvas/80 transition hover:border-white/40 hover:text-canvas">
                  {j.label}
                </Link>
              </li>
            ))}
          </ul>
        }
      >
        Each series explores a different side of African identity, from quiet introspection to love,
        family and belonging, all told through the same rhythmic, hand-painted marks.
      </PageIntro>
      <UnspokenSeries />
      <MarkLanguage />
      <EmbraceFeature />
      <KinshipSeries />
    </>
  );
}
