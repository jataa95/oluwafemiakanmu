import Image from "next/image";
import logo from "@/assets/logo.png";
import { site } from "@/content/site";

export function Logo({ withName = true, size = 40 }: { withName?: boolean; size?: number }) {
  return (
    <span className="inline-flex items-center gap-3">
      <Image
        src={logo}
        alt={withName ? "" : `${site.name} logo`}
        width={size}
        height={size}
        className="rounded-full ring-1 ring-white/10"
        sizes={`${size * 2}px`}
      />
      {withName && (
        <span className="leading-none">
          <span className="block font-display text-[1.35rem] tracking-tight">{site.name}</span>
          <span className="mt-1 block text-[0.62rem] font-semibold uppercase tracking-[0.25em] text-muted">
            Mixed-media artist
          </span>
        </span>
      )}
    </span>
  );
}
