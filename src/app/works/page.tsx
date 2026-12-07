import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { WorksGallery } from "@/components/WorksGallery";
import { works } from "@/content/works";

export const metadata: Metadata = {
  title: "Works",
  description:
    "Original mixed-media paintings and fine art prints by Oluwafemi Akanmu, with prices, sizes and in-room views.",
  alternates: { canonical: "/works" },
};

export default function WorksPage() {
  const originals = works.filter((w) => w.kind !== "print").length;
  return (
    <>
      <PageIntro
        tone="light"
        eyebrow="Original works"
        title={<>One of one. <em>Made by hand.</em></>}
      >
        {originals} original paintings on canvas, plus fine art prints. Open any work for close-ups,
        in-room views and prices, then collect direct or on Saatchi Art.
      </PageIntro>
      <section className="bg-canvas pb-24 text-ink sm:pb-32">
        <div className="container-x">
          <WorksGallery />
        </div>
      </section>
    </>
  );
}
