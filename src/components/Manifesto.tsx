"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Manifesto() {
  const prefersReducedMotion = useReducedMotion();
  const { manifesto } = content;

  return (
    <section
      id="manifesto"
      className="relative px-5 sm:px-8 py-28 sm:py-36"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="text-[var(--accent)] text-xs uppercase tracking-[0.32em] mb-8 flex items-center gap-3" style={{ fontFamily: "var(--font-mono), monospace" }}>
            <span className="h-px w-8 bg-[var(--accent)]" />
            {manifesto.kicker}
          </div>
          <motion.h2
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(2.5rem,6vw,5rem)] leading-[0.96] tracking-[-0.03em] text-[var(--ink)] uppercase font-bold"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            {manifesto.headline.split(" ").map((w, i, arr) => (
              <span
                key={i}
                className={`inline-block mr-[0.15em] ${
                  w === "second" || w === "half" ? "text-[var(--accent)] italic" : ""
                }`}
              >
                {w}
              </span>
            ))}
          </motion.h2>
        </div>
        <div className="lg:col-span-7">
          <div className="space-y-7 text-[var(--ink-muted)] text-lg leading-[1.75] max-w-[58ch]">
            {manifesto.body.map((p, i) => (
              <motion.p
                key={i}
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.7, delay: i * 0.12 }}
              >
                {i === 0 ? (
                  <>
                    <span className="text-[var(--ink)] font-bold uppercase tracking-tight">{p.split(".")[0]}.</span>{" "}
                    {p.split(".").slice(1).join(".").trim()}
                  </>
                ) : (
                  p
                )}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
