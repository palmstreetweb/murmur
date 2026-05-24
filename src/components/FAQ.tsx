"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();
  const { faq } = content;

  return (
    <section
      id="faq"
      className="relative px-5 sm:px-8 py-28 sm:py-36 border-t border-[var(--rule)]"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="text-[var(--accent)] text-xs uppercase tracking-[0.32em] mb-6" style={{ fontFamily: "var(--font-mono), monospace" }}>
            // FAQ.aiff
          </div>
          <h2
            className="text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.0] tracking-[-0.03em] text-[var(--ink)] uppercase font-bold"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            {faq.heading.split(" ").map((w, i, arr) => (
              <span key={i} className={i >= arr.length - 2 ? "text-[var(--accent)] italic" : ""}>
                {w}{i < arr.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>
        </div>
        <ul className="lg:col-span-8 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="w-full grid grid-cols-12 gap-4 py-7 sm:py-8 text-left items-baseline group"
                >
                  <span
                    className="col-span-1 text-xs uppercase tracking-[0.22em] text-[var(--accent)] tabular-nums"
                    style={{ fontFamily: "var(--font-mono), monospace" }}
                  >
                    Q{String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="col-span-10 text-xl sm:text-2xl text-[var(--ink)] leading-snug group-hover:text-[var(--accent)] transition-colors font-bold"
                    style={{ fontFamily: "var(--font-display), sans-serif" }}
                  >
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="col-span-1 justify-self-end text-[var(--accent)] text-2xl leading-none"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      initial={prefersReducedMotion ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-12 gap-4 pb-7 -mt-2">
                        <span className="col-span-1" />
                        <p className="col-span-10 text-[var(--ink-muted)] leading-relaxed max-w-[60ch]">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
