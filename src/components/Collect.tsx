import Image from "next/image";
import { PageIntro } from "./PageIntro";
import { Reveal } from "./Reveal";
import { Brush, Mail, Signature, Truck } from "./icons";
import tube from "@/assets/works/shipping-tube.jpg";
import framed from "@/assets/works/embrace-2-framed.jpg";

const steps = [
  {
    icon: Mail,
    title: "Inquire",
    body: "Tell us which work you love, or what you’d like commissioned. You’ll get availability, extra photos and a shipping quote. Prefer instant checkout? Buy on Saatchi Art.",
  },
  {
    icon: Signature,
    title: "Secure your piece",
    body: "Confirm your purchase with secure payment. Every original is a one-of-one, signed by the artist.",
  },
  {
    icon: Truck,
    title: "Shipped worldwide",
    body: "Your canvas is carefully rolled and protected in a sturdy tube, then shipped with tracking to your door.",
  },
  {
    icon: Brush,
    title: "Stretch, frame & hang",
    body: "Any local framer can stretch and frame your work. Ask us for framing guidance for your space.",
  },
];

export function Collect({ asPage = false }: { asPage?: boolean }) {
  return (
    <>
      {asPage && (
        <PageIntro eyebrow="Collecting, made simple" title={<>From the studio <em className="text-brush">to your wall.</em></>}>
          Collecting original art should feel personal, not complicated. Here is exactly what
          happens after you reach out.
        </PageIntro>
      )}
    <section id="collect" className="relative bg-canvas py-24 text-ink sm:py-32">
      <div className="container-x">
        {!asPage && (
          <Reveal className="mb-16 max-w-3xl">
            <p className="eyebrow text-berry">Collecting, made simple</p>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.95]">
              From the studio <em>to your wall.</em>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
              Collecting original art should feel personal, not complicated. Here is exactly what
              happens after you reach out.
            </p>
          </Reveal>
        )}

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <ol className="grid gap-px overflow-hidden rounded-sm bg-ink/10 sm:grid-cols-2">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="bg-canvas p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-full bg-ink text-canvas">
                    <s.icon />
                  </span>
                  <span className="font-display text-5xl text-ink/15">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-3xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/65">{s.body}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={150} className="grid grid-cols-2 gap-4">
            <figure className="overflow-hidden rounded-sm">
              <Image
                src={tube}
                alt="A rolled artwork wrapped and labelled, beside a protective shipping tube"
                sizes="(min-width:1024px) 20vw, 45vw"
                placeholder="blur"
                className="aspect-[3/4] h-auto w-full object-cover"
              />
              <figcaption className="mt-2 text-xs text-ink/55">Packed with care, ready to travel</figcaption>
            </figure>
            <figure className="mt-12 overflow-hidden rounded-sm">
              <Image
                src={framed}
                alt="The Embrace II framed in black and gold"
                sizes="(min-width:1024px) 20vw, 45vw"
                placeholder="blur"
                className="aspect-[3/4] h-auto w-full object-cover"
              />
              <figcaption className="mt-2 text-xs text-ink/55">The Embrace II, framed</figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
    </>
  );
}
