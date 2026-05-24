import { business } from "@/lib/business";

type Props = { className?: string };

// Tier 2 — wordmark + tiny EQ-bar accent glyph.
export default function Logo({ className = "" }: Props) {
  return (
    <span
      aria-label={business.name}
      className={`inline-flex items-end gap-2 select-none ${className}`}
      style={{ fontFamily: "var(--font-display), sans-serif" }}
    >
      <span
        className="flex items-end gap-[2px] h-[1em] -mb-0.5"
        aria-hidden
      >
        <span className="w-[3px] h-[40%] bg-[var(--accent)] eq-bar eq-bar-1" />
        <span className="w-[3px] h-[80%] bg-[var(--accent)] eq-bar eq-bar-2" />
        <span className="w-[3px] h-[60%] bg-[var(--accent)] eq-bar eq-bar-3" />
        <span className="w-[3px] h-[95%] bg-[var(--accent)] eq-bar eq-bar-4" />
      </span>
      <span
        className="text-[1.05em] leading-none font-bold tracking-[-0.01em] lowercase"
      >
        murmur.
      </span>
    </span>
  );
}
