"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useActionState, useState } from "react";
import { submitInquiry, type FormState } from "@/app/actions";
import { site } from "@/content/site";
import { works } from "@/content/works";
import { ArrowRight, Instagram, Mail } from "./icons";

const initial: FormState = { status: "idle" };

const field =
  "w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3.5 text-canvas placeholder:text-canvas/35 outline-none transition focus:border-sky-bright focus:bg-white/[0.06] focus:ring-4 focus:ring-sky/15";

const otherTopics = ["commission", "exhibition", "press", "general"];
const isTopic = (t: string | null): t is string =>
  !!t && (otherTopics.includes(t) || works.some((w) => w.slug === t));

/** Reads ?topic= from the URL (an artwork slug or a general topic) to prefill the form. */
function InquiryFormFromUrl() {
  const t = useSearchParams().get("topic");
  const topic = isTopic(t) ? t : "general";
  return <InquiryForm key={topic} initialTopic={topic} />;
}

export function InquiryForm({ initialTopic = "general" }: { initialTopic?: string }) {
  const [state, action, pending] = useActionState(submitInquiry, initial);
  const [topic, setTopic] = useState(initialTopic);
  const work = works.find((w) => w.slug === topic);

  if (state.status === "success") {
    return (
      <div role="status" className="py-2">
        <span className="inline-block h-2.5 w-12 rounded-full bg-brush" />
        <h3 className="mt-6 font-display text-4xl">Message received.</h3>
        <p className="mt-4 text-lg leading-relaxed text-canvas/75">{state.message}</p>
        <Link href="/works" className="btn-ghost mt-8 text-canvas">Keep browsing</Link>
      </div>
    );
  }

  if (state.status === "fallback" && state.draft) {
    return <Fallback draft={state.draft} message={state.message} />;
  }

  const v = state.fields ?? {};
  return (
    <form action={action} className="grid gap-5" noValidate>
      {work && (
        <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
          <span
            className="block size-14 shrink-0 rounded-lg bg-cover bg-center"
            style={{ backgroundImage: `url(${work.views[0].src.src})` }}
            aria-hidden
          />
          <span className="min-w-0">
            <span className="block text-xs uppercase tracking-[0.16em] text-canvas/50">Inquiring about</span>
            <span className="block truncate font-display text-xl">{work.title}</span>
          </span>
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Your name
          <input name="name" required autoComplete="name" defaultValue={v.name} className={field} placeholder="Full name" />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Email
          <input name="email" type="email" required autoComplete="email" defaultValue={v.email} className={field} placeholder="you@example.com" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          I’m interested in
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className={`${field} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22><path d=%22M1 1l5 5 5-5%22 stroke=%22%23eeead9%22 stroke-width=%221.6%22 fill=%22none%22/></svg>')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`}
          >
            <optgroup label="Collect a work">
              {works.map((w) => (
                <option key={w.slug} value={w.slug} className="bg-ink">
                  {w.title}
                </option>
              ))}
            </optgroup>
            <optgroup label="Other">
              <option value="commission" className="bg-ink">Commission a work</option>
              <option value="exhibition" className="bg-ink">Exhibition / gallery</option>
              <option value="press" className="bg-ink">Press / collaboration</option>
              <option value="general" className="bg-ink">General question</option>
            </optgroup>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Country <span className="sr-only">(for a shipping quote)</span>
          <input name="country" autoComplete="country-name" defaultValue={v.country} className={field} placeholder="For your shipping quote" />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium">
        <span>
          Message <span className="font-normal text-canvas/45">(optional)</span>
        </span>
        <textarea
          name="message"
          rows={4}
          defaultValue={v.message}
          className={`${field} resize-y`}
          placeholder="Tell us about your space, a commission idea, or any questions…"
        />
      </label>
      {/* Topic is carried in a hidden field so React's post-submit form reset can't drop it */}
      <input type="hidden" name="topic" value={topic} />
      {/* honeypot */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {state.status === "error" && (
        <p role="alert" className="rounded-lg bg-berry/15 px-4 py-3 text-sm text-[#ffb3c8]">
          {state.message}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn-primary mt-2 w-full py-4 text-base disabled:opacity-70 sm:w-auto sm:justify-self-start sm:px-10">
        {pending ? "Sending…" : "Send inquiry"} {!pending && <ArrowRight />}
      </button>
      <p className="text-xs text-canvas/45">
        No obligation. Your details are only used to reply to you.
      </p>
    </form>
  );
}

function Fallback({ draft, message }: { draft: string; message?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  const mailto = site.email
    ? `mailto:${site.email}?subject=${encodeURIComponent("Artwork inquiry")}&body=${encodeURIComponent(draft)}`
    : null;

  return (
    <div role="status">
      <p className="font-display text-3xl">{message}</p>
      <pre className="mt-5 max-h-56 overflow-auto whitespace-pre-wrap rounded-xl bg-ink-2 p-4 font-sans text-sm leading-relaxed text-canvas/80">
        {draft}
      </pre>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {mailto && (
          <a href={mailto} className="btn-primary">
            <Mail /> Send by email
          </a>
        )}
        <a
          href={site.links.instagramDm}
          target="_blank"
          rel="noopener"
          onClick={copy}
          className={mailto ? "btn-ghost text-canvas" : "btn-primary"}
        >
          <Instagram /> Copy & send on Instagram
        </a>
        <button type="button" onClick={copy} className="btn-ghost text-canvas">
          {copied ? "Copied ✓" : "Copy message"}
        </button>
      </div>
    </div>
  );
}

export function InquirySection() {
  return (
    <section id="inquire" className="relative isolate overflow-hidden pb-24 pt-36 sm:pb-32 sm:pt-44">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -right-40 top-0 size-[36rem] rounded-full bg-berry/20 blur-[130px]" />
        <div className="absolute -left-40 bottom-0 size-[30rem] rounded-full bg-sky/15 blur-[130px]" />
      </div>
      <div className="container-x grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="eyebrow text-sky-bright">Inquire to collect</p>
          <h1 className="mt-4 font-display text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.92]">
            Bring a piece <em className="text-brush">home.</em>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-canvas/70">
            Ask about a work, request a shipping quote, or start a commission. You’ll get a personal
            reply from the studio.
          </p>
          <ul className="mt-10 space-y-4 text-canvas/80">
            {[
              "Availability, extra photos & framing advice",
              "Worldwide shipping, rolled in a protective tube",
              "Commissions, exhibitions & collaborations welcome",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-5 shrink-0 rounded-full bg-brush" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-10 border-t border-white/10 pt-8">
            <p className="text-sm text-canvas/50">Prefer to message directly?</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={site.links.instagramDm} target="_blank" rel="noopener" className="btn-ghost text-canvas">
                <Instagram /> DM on Instagram
              </a>
              {site.email && (
                <a href={`mailto:${site.email}`} className="btn-ghost text-canvas">
                  <Mail /> {site.email}
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-ink-2/70 p-6 shadow-2xl backdrop-blur sm:p-10">
          <Suspense fallback={<InquiryForm />}>
            <InquiryFormFromUrl />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
