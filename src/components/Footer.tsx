"use client";

import Link from "next/link";
import { useActionState } from "react";
import { joinCollectorsList, type FormState } from "@/app/actions";
import { nav, site } from "@/content/site";
import { Logo } from "./Logo";
import { ArrowRight, Instagram, Threads, Globe } from "./icons";

const initial: FormState = { status: "idle" };

export function Footer() {
  const [state, action, pending] = useActionState(joinCollectorsList, initial);

  return (
    <footer className="border-t border-white/10 bg-ink-2 pb-28 pt-20 sm:pb-12">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow text-ember">The collector list</p>
            <h2 className="mt-4 max-w-xl font-display text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[0.98]">
              See new works <em className="text-brush">before anyone else.</em>
            </h2>
            <p className="mt-4 max-w-md text-canvas/65">
              Originals are one of one. Join the list for first access to new paintings and studio
              news. No spam, ever.
            </p>
          </div>
          <div>
            {state.status === "success" ? (
              <p role="status" className="rounded-2xl border border-white/10 p-6 text-lg">{state.message}</p>
            ) : state.status === "fallback" ? (
              <div className="rounded-2xl border border-white/10 p-6">
                <p>{state.message}</p>
                <a href={site.links.instagram} target="_blank" rel="noopener" className="btn-primary mt-4">
                  <Instagram /> Follow {site.handle}
                </a>
              </div>
            ) : (
              <form action={action} className="flex flex-col gap-3 sm:flex-row">
                <label className="sr-only" htmlFor="collector-email">Email address</label>
                <input
                  id="collector-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Your email address"
                  className="min-w-0 flex-1 rounded-full border border-white/12 bg-white/[0.04] px-6 py-4 outline-none transition placeholder:text-canvas/35 focus:border-sky-bright focus:ring-4 focus:ring-sky/15"
                />
                <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                <button disabled={pending} className="btn-primary py-4 disabled:opacity-70">
                  {pending ? "Joining…" : "Join the list"} <ArrowRight />
                </button>
              </form>
            )}
            {state.status === "error" && (
              <p role="alert" className="mt-3 text-sm text-[#ffb3c8]">{state.message}</p>
            )}
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-10 border-t border-white/10 pt-10 md:flex-row md:items-center md:justify-between">
          <Link href="/" aria-label="Home"><Logo /></Link>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-canvas/65">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-canvas">{n.label}</Link>
            ))}
          </nav>
          <div className="flex gap-3">
            {[
              { href: site.links.instagram, label: "Instagram", Icon: Instagram },
              { href: site.links.threads, label: "Threads", Icon: Threads },
              { href: site.links.saatchi, label: "Saatchi Art", Icon: Globe },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener"
                aria-label={label}
                className="grid size-11 place-items-center rounded-full border border-white/15 transition hover:border-transparent hover:bg-brush"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
        <p className="mt-10 text-xs text-canvas/40">
          © {site.name}. All artworks and images are the property of the artist and may not be
          reproduced without permission.
        </p>
      </div>
    </footer>
  );
}
