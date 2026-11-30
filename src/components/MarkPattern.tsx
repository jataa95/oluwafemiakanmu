import { useId } from "react";

/**
 * A tileable SVG of rounded, hand-painted-looking capsule marks, echoing the
 * rhythmic white marks that run through the artist's portraits.
 */
function prng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function marks(seed: number, tile: number, cells: number) {
  const rand = prng(seed);
  const size = tile / cells;
  const out: string[] = [];
  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {
      const cx = x * size + size / 2 + (rand() - 0.5) * size * 0.25;
      const cy = y * size + size / 2 + (rand() - 0.5) * size * 0.25;
      const angle = rand() * Math.PI;
      const len = size * (0.28 + rand() * 0.22);
      const dx = Math.cos(angle) * len;
      const dy = Math.sin(angle) * len;
      if (rand() < 0.55) {
        // gentle arc
        const bend = (rand() - 0.5) * size * 0.9;
        const nx = -Math.sin(angle) * bend;
        const ny = Math.cos(angle) * bend;
        out.push(
          `M${(cx - dx).toFixed(1)} ${(cy - dy).toFixed(1)}Q${(cx + nx).toFixed(1)} ${(cy + ny).toFixed(1)} ${(cx + dx).toFixed(1)} ${(cy + dy).toFixed(1)}`,
        );
      } else {
        out.push(
          `M${(cx - dx).toFixed(1)} ${(cy - dy).toFixed(1)}L${(cx + dx).toFixed(1)} ${(cy + dy).toFixed(1)}`,
        );
      }
    }
  }
  return out.join("");
}

type Props = {
  className?: string;
  color?: string;
  seed?: number;
  tile?: number;
  cells?: number;
  strokeWidth?: number;
};

export function MarkPattern({
  className,
  color = "currentColor",
  seed = 7,
  tile = 280,
  cells = 7,
  strokeWidth = 11,
}: Props) {
  const id = useId().replace(/:/g, "");
  const d = marks(seed, tile, cells);
  return (
    <svg aria-hidden="true" className={className} width="100%" height="100%">
      <defs>
        <pattern id={`mp-${id}`} width={tile} height={tile} patternUnits="userSpaceOnUse">
          <path
            d={d}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#mp-${id})`} />
    </svg>
  );
}
