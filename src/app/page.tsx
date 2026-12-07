import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { WorksGallery } from "@/components/WorksGallery";
import { UnspokenSeries, MarkLanguage } from "@/components/Series";
import { EmbraceFeature } from "@/components/Embrace";
import { About } from "@/components/About";
import { Collect } from "@/components/Collect";
import { Faq } from "@/components/Faq";
import { InquirySection } from "@/components/Inquiry";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { Reveal } from "@/components/Reveal";
import { works } from "@/content/works";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />

        <section id="works" className="bg-canvas py-24 text-ink sm:py-32">
          <div className="container-x">
            <Reveal className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="eyebrow text-berry">Original works</p>
                <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.95]">
                  One of one. <em>Made by hand.</em>
                </h2>
              </div>
              <p className="max-w-md text-lg leading-relaxed text-ink/65">
                {works.filter((w) => w.kind !== "print").length} original paintings on canvas.
                Tap any work for close-ups and in-room views, then collect direct or on Saatchi Art.
              </p>
            </Reveal>
            <WorksGallery />
          </div>
        </section>

        <UnspokenSeries />
        <MarkLanguage />
        <EmbraceFeature />
        <About />
        <Collect />
        <Faq />
        <InquirySection />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
