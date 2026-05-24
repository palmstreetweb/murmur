"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Episodes() {
  const prefersReducedMotion = useReducedMotion();
  const { episodes } = content;

  return (
    <section
      id="episodes"
      className="relative px-5 sm:px-8 py-28 sm:py-36 bg-[var(--bg-surf)] border-y border-[var(--rule)]"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex items-baseline gap-4 mb-6">
          <span className="text-[var(--accent)] text-xs uppercase tracking-[0.32em]" style={{ fontFamily: "var(--font-mono), monospace" }}>
            {episodes.kicker}
          </span>
        </div>
        <h2
          className="text-[clamp(2rem,5vw,4.4rem)] leading-[1.0] tracking-[-0.03em] text-[var(--ink)] uppercase font-bold max-w-[22ch] mb-16"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          {episodes.heading.split(" ").map((w, i, arr) => (
            <span key={i} className={i === 1 || i === 2 ? "text-[var(--accent)]" : ""}>
              {w}{i < arr.length - 1 ? " " : ""}
            </span>
          ))}
        </h2>

        <ul className="space-y-3">
          {episodes.items.map((ep, i) => (
            <motion.li
              key={ep.number}
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group bg-[var(--bg)] border border-[var(--rule)] hover:border-[var(--accent)] transition-colors"
            >
              <div className="grid grid-cols-12 gap-4 sm:gap-6 p-6 sm:p-8 items-start">
                {/* Play button */}
                <button
                  type="button"
                  className="col-span-2 sm:col-span-1 w-12 h-12 rounded-full bg-[var(--accent)] text-[var(--on-accent)] flex items-center justify-center hover:bg-[var(--accent-hover)] transition-colors"
                  aria-label={`Play episode ${ep.number}`}
                >
                  <span className="text-base leading-none ml-0.5">▶</span>
                </button>
                {/* Episode no */}
                <div className="col-span-10 sm:col-span-1">
                  <div
                    className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink-muted)]"
                    style={{ fontFamily: "var(--font-mono), monospace" }}
                  >
                    Ep
                  </div>
                  <div className="text-2xl text-[var(--accent)] tabular-nums font-bold" style={{ fontFamily: "var(--font-mono), monospace" }}>
                    {ep.number}
                  </div>
                </div>
                <div className="col-span-12 sm:col-span-7">
                  <div className="text-[10px] uppercase tracking-[0.28em] text-[var(--accent)] mb-2" style={{ fontFamily: "var(--font-mono), monospace" }}>
                    {ep.show}
                  </div>
                  <h3
                    className="text-xl sm:text-2xl text-[var(--ink)] leading-snug mb-3 group-hover:text-[var(--accent)] transition-colors"
                    style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: 700 }}
                  >
                    {ep.title}
                  </h3>
                  <p className="text-[var(--ink-muted)] text-sm leading-relaxed max-w-[60ch]">{ep.blurb}</p>
                </div>
                <div className="col-span-12 sm:col-span-3 sm:text-right">
                  <div className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink-faint)] mb-1" style={{ fontFamily: "var(--font-mono), monospace" }}>
                    {ep.date}
                  </div>
                  <div className="text-base text-[var(--ink)] tabular-nums font-bold" style={{ fontFamily: "var(--font-mono), monospace" }}>
                    {ep.duration}
                  </div>
                  <div className="text-xs text-[var(--ink-muted)] italic mt-2" style={{ fontFamily: "var(--font-serif), Georgia, serif" }}>
                    {ep.guest}
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
