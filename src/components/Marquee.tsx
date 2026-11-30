const items = [
  "The Beauty of Unspoken Things",
  "Charcoal & Acrylic",
  "The Embrace",
  "African Culture & Identity",
  "Original Works on Canvas",
  "Shipped Worldwide",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-ink-2 py-5" aria-hidden>
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl italic text-canvas/80 sm:text-3xl">
            {t}
            <span className="inline-block h-2.5 w-7 rounded-full bg-brush" />
          </span>
        ))}
      </div>
    </div>
  );
}
