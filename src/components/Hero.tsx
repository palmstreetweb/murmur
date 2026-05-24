"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { content } from "@/lib/content";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const trackY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

  const { hero } = content;

  return (
    <section
      ref={ref}
      id="top"
      className="relative pt-[120px] pb-12 px-5 sm:px-8 min-h-[100svh] flex flex-col overflow-hidden"
    >
      {/* Vertical kinetic strip on the right */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: trackY }}
        aria-hidden
        className="hidden lg:flex absolute -right-4 top-0 bottom-0 w-32 flex-col items-end justify-start gap-12 pointer-events-none select-none overflow-hidden text-[var(--accent)]/15"
      >
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="text-[5rem] leading-[0.85] font-bold tracking-tight"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            {i % 3 === 0 ? "MURMUR" : i % 3 === 1 ? "MURMUR." : "MURMUR"}
          </span>
        ))}
      </motion.div>

      <div className="relative max-w-[1400px] mx-auto w-full flex-1 flex flex-col justify-center">
        {/* Kicker bar */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-3 mb-12 text-xs uppercase tracking-[0.28em] text-[var(--ink-muted)]"
        >
          <span className="flex items-end gap-[3px] h-4">
            <span className="w-[3px] h-[40%] bg-[var(--accent)] eq-bar eq-bar-1" />
            <span className="w-[3px] h-[80%] bg-[var(--accent)] eq-bar eq-bar-2" />
            <span className="w-[3px] h-[60%] bg-[var(--accent)] eq-bar eq-bar-3" />
          </span>
          <span>{hero.kicker}</span>
        </motion.div>

        {/* Kinetic headline */}
        <h1
          className="text-[clamp(3rem,12vw,11rem)] leading-[0.88] tracking-[-0.04em] uppercase font-bold mb-12"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          <span className="flex flex-wrap items-baseline gap-x-[0.16em] gap-y-2">
            {hero.words.map((w, i) => (
              <motion.span
                key={`${w}-${i}`}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 60, scale: 0.92 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.15 + i * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`inline-block ${
                  i === 0
                    ? "text-[var(--ink)]"
                    : w === "closely."
                    ? "text-[var(--accent)]"
                    : i === 2
                    ? "outline-only"
                    : "text-[var(--ink)]"
                }`}
              >
                {w}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="text-[var(--ink-muted)] text-lg leading-relaxed max-w-[52ch] mb-10"
        >
          {hero.sub}
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-12"
        >
          <a
            href={hero.primaryCta.href}
            className="group inline-flex items-center justify-center gap-3 bg-[var(--accent)] text-[var(--on-accent)] px-7 py-4 text-sm uppercase tracking-[0.22em] font-bold hover:bg-[var(--accent-hover)] transition-colors"
          >
            <span className="text-base leading-none">▶</span>
            {hero.primaryCta.name}
          </a>
          <a
            href={hero.secondaryCta.href}
            className="group inline-flex items-center justify-center gap-3 border border-[var(--ink-muted)]/40 text-[var(--ink)] px-7 py-4 text-sm uppercase tracking-[0.22em] font-bold hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            {hero.secondaryCta.name}
          </a>
        </motion.div>

        {/* Now-playing strip */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.25 }}
          className="inline-flex items-center gap-4 border-t border-[var(--rule)] pt-6 max-w-[600px]"
        >
          <span className="text-[10px] uppercase tracking-[0.28em] text-[var(--accent)] flex items-center gap-2" style={{ fontFamily: "var(--font-mono), monospace" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] pulse-soft" />
            Now playing
          </span>
          <span className="text-sm text-[var(--ink)] truncate">
            <span className="italic">The Quiet Room</span> · Ep. 212 · How the architect started building only at night.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
