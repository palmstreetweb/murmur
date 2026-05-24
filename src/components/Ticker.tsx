import { content } from "@/lib/content";

export default function Ticker() {
  const items = content.ticker;
  return (
    <div className="marquee-host bg-[var(--accent)] text-[var(--on-accent)] overflow-hidden py-3 border-y-2 border-[var(--accent)]">
      <div className="marquee flex gap-12 whitespace-nowrap min-w-max">
        {[...Array(3)].map((_, k) => (
          <div key={k} className="flex gap-12 items-center">
            {items.map((t, i) => (
              <span
                key={`${k}-${i}`}
                className="text-sm uppercase tracking-[0.32em] font-bold flex items-center gap-3"
                style={{ fontFamily: "var(--font-mono), monospace" }}
              >
                {t}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
