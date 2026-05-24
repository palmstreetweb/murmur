"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Shows() {
  const prefersReducedMotion = useReducedMotion();
  const { shows } = content;

  return (
    <section
      id="shows"
      className="relative px-5 sm:px-8 py-28 sm:py-36 border-t border-[var(--rule)]"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between gap-8 flex-wrap mb-12">
          <div className="text-[var(--accent)] text-xs uppercase tracking-[0.32em]" style={{ fontFamily: "var(--font-mono), monospace" }}>
            {shows.kicker}
          </div>
          <span className="text-xs uppercase tracking-[0.28em] text-[var(--ink-muted)]" style={{ fontFamily: "var(--font-mono), monospace" }}>
            {shows.items.length} active feeds
          </span>
        </div>
        <h2
          className="text-[clamp(2rem,5.4vw,4.6rem)] leading-[1.0] tracking-[-0.03em] text-[var(--ink)] uppercase font-bold max-w-[22ch] mb-16"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          {shows.heading.split(" ").map((w, i, arr) => (
            <span
              key={i}
              className={i >= arr.length - 2 ? "text-[var(--accent)]" : ""}
            >
              {w}
              {i < arr.length - 1 ? " " : ""}
            </span>
          ))}
        </h2>

        <ul className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
          {shows.items.map((s, i) => (
            <motion.li
              key={s.slug}
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="group grid grid-cols-12 gap-4 sm:gap-6 py-8 sm:py-10 items-center hover:bg-[var(--bg-surf)] transition-colors -mx-3 px-3"
            >
              <span
                className="col-span-2 sm:col-span-1 text-[var(--accent)] text-2xl sm:text-3xl tabular-nums font-bold"
                style={{ fontFamily: "var(--font-mono), monospace" }}
              >
                {s.number}
              </span>
              <div className="col-span-10 sm:col-span-3 relative aspect-square overflow-hidden">
                <Image
                  src={s.image.src}
                  alt={s.image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 mix-blend-multiply opacity-40 transition-opacity group-hover:opacity-10"
                  style={{ background: s.hue }}
                />
              </div>
              <div className="col-span-12 sm:col-span-6">
                <h3
                  className="text-3xl sm:text-4xl text-[var(--ink)] uppercase font-bold leading-tight mb-2"
                  style={{ fontFamily: "var(--font-display), sans-serif" }}
                >
                  {s.title}
                </h3>
                <p className="text-[var(--accent)] text-sm mb-3 italic" style={{ fontFamily: "var(--font-serif), Georgia, serif" }}>
                  {s.subtitle}
                </p>
                <p className="text-[var(--ink-muted)] text-base leading-relaxed max-w-[55ch]">{s.blurb}</p>
              </div>
              <div className="col-span-12 sm:col-span-2 sm:text-right">
                <div className="text-[10px] uppercase tracking-[0.28em] mb-1 text-[var(--accent)]" style={{ fontFamily: "var(--font-mono), monospace" }}>
                  {s.status}
                </div>
                <div className="text-2xl text-[var(--ink)] tabular-nums font-bold" style={{ fontFamily: "var(--font-mono), monospace" }}>
                  {s.episodes}
                </div>
                <a
                  href={`#${s.slug}`}
                  className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.22em] text-[var(--ink-muted)] hover:text-[var(--accent)] mt-3 group-hover:gap-2 transition-all"
                  style={{ fontFamily: "var(--font-mono), monospace" }}
                >
                  ▶ Listen
                </a>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
