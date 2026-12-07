import Link from "next/link";
import { Reveal } from "./Reveal";
import { Plus } from "./icons";

const faqs = [
  {
    q: "Are these original paintings?",
    a: "Yes. Every painting listed is an original, one-of-one work on canvas, hand-painted and signed by Oluwafemi Akanmu. Works marked “Fine art print” are archival prints of an original.",
  },
  {
    q: "How much are the paintings, and how do I buy one?",
    a: "Prices are shown on each work. You can check out securely on Saatchi Art, where shipping is included and returns are free for 14 days, or inquire direct for availability, extra photos, framing and a shipping quote for your location.",
  },
  {
    q: "Do you ship internationally?",
    a: "Yes, works ship worldwide. Canvases are carefully rolled and protected inside a sturdy tube, which keeps them safe and makes shipping more affordable.",
  },
  {
    q: "Will the painting arrive stretched or framed?",
    a: "Works ship rolled, ready to be stretched and framed by a local framer. If you’d prefer a stretched or framed piece, mention it in your inquiry and we’ll discuss options.",
  },
  {
    q: "Are prints available?",
    a: "Yes, selected works are available as archival-grade, fade-resistant fine art prints on canvas through Saatchi Art, with frame and canvas-wrap options.",
  },
  {
    q: "Do you accept commissions?",
    a: "Select commissions are welcome, from personal portraits to pieces for homes, offices and hospitality spaces. Share your idea, preferred size and timeline in the form.",
  },
  {
    q: "Can galleries, curators or press get in touch?",
    a: "Absolutely. Choose “Exhibition / gallery” or “Press / collaboration” in the form and include any relevant details.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="eyebrow text-ember">Questions</p>
          <h2 className="mt-4 font-display text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.95]">
            Good to <em className="text-brush">know</em>
          </h2>
          <p className="mt-6 max-w-sm text-canvas/65">
            Can’t find your answer? Send a message and you’ll get a personal reply.
          </p>
          <Link href="/contact?topic=general" className="btn-ghost mt-8 text-canvas">Ask a question</Link>
        </Reveal>

        <Reveal delay={100} className="divide-y divide-white/10 border-y border-white/10">
          {faqs.map((f) => (
            <details key={f.q} className="group py-6">
              <summary className="flex cursor-pointer items-center justify-between gap-6 text-left text-lg font-semibold">
                {f.q}
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15 transition duration-300 group-open:rotate-45 group-open:bg-brush group-open:border-transparent">
                  <Plus width={16} height={16} />
                </span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-canvas/70">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
