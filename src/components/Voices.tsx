"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Voices() {
  const prefersReducedMotion = useReducedMotion();
  const { voices } = content;

  return (
    <section
      id="voices"
      className="relative px-5 sm:px-8 py-28 sm:py-36 border-t border-[var(--rule)]"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="text-[var(--accent)] text-xs uppercase tracking-[0.32em] mb-6" style={{ fontFamily: "var(--font-mono), monospace" }}>
          {voices.kicker}
        </div>
        <h2
          className="text-[clamp(2rem,5.4vw,4.8rem)] leading-[0.98] tracking-[-0.03em] text-[var(--ink)] uppercase font-bold max-w-[20ch] mb-16"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          {voices.heading.split(",").map((part, i, arr) => (
            <span key={i} className={i === arr.length - 1 ? "text-[var(--accent)] italic" : ""}>
              {part.trim()}
              {i < arr.length - 1 ? ", " : ""}
            </span>
          ))}
        </h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {voices.people.map((p, i) => (
            <motion.li
              key={p.slug}
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
            >
              <Link
                href={`/voices/${p.slug}`}
                className="group block"
                aria-label={`Read about ${p.name}`}
              >
                <div className="relative aspect-[3/4] mb-6 overflow-hidden">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[10px] uppercase tracking-[0.28em] text-[var(--ink)]" style={{ fontFamily: "var(--font-mono), monospace" }}>
                    <span>V0{i + 1}</span>
                    <span className="text-[var(--accent)] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] pulse-soft" />
                      ON AIR
                    </span>
                  </div>
                </div>
                <h3
                  className="text-2xl text-[var(--ink)] uppercase font-bold leading-tight mb-1 group-hover:text-[var(--accent)] transition-colors"
                  style={{ fontFamily: "var(--font-display), sans-serif" }}
                >
                  {p.name}
                </h3>
                <div className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink-muted)] mb-3" style={{ fontFamily: "var(--font-mono), monospace" }}>
                  {p.role}
                </div>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-4">{p.cameo}</p>
                <span
                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.28em] text-[var(--accent)] group-hover:gap-2 transition-all"
                  style={{ fontFamily: "var(--font-mono), monospace" }}
                >
                  ▶ Open profile
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
