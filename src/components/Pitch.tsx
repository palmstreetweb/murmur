"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";
import { business } from "@/lib/business";
import PitchSelector from "./PitchSelector";

const FORMATS = ["Long-form interview", "Narrative documentary", "Audio essay", "Field recordings", "Other"];

export default function Pitch() {
  const prefersReducedMotion = useReducedMotion();
  const { pitch } = content;

  const [format, setFormat] = useState(FORMATS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; title?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!name.trim()) next.name = "Tell us who's pitching.";
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) next.email = "We need an email to reply to.";
    if (!title.trim()) next.title = "Give the show a working title.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSubmitted(true);
  };

  return (
    <section
      id="pitch"
      className="relative px-5 sm:px-8 py-28 sm:py-36 border-t border-[var(--rule)]"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="text-[var(--accent)] text-xs uppercase tracking-[0.32em] mb-6" style={{ fontFamily: "var(--font-mono), monospace" }}>
            {pitch.kicker}
          </div>
          <h2
            className="text-[clamp(2rem,5vw,4.2rem)] leading-[1.0] tracking-[-0.03em] text-[var(--ink)] uppercase font-bold mb-6"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            {pitch.heading.split(" ").map((w, i, arr) => (
              <span key={i} className={i === arr.length - 1 ? "text-[var(--accent)] italic" : ""}>
                {w}{i < arr.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>
          <p className="text-[var(--ink-muted)] leading-relaxed max-w-[42ch] mb-10">{pitch.body}</p>

          <div className="space-y-3 pt-6 border-t border-[var(--rule)]">
            <div className="flex items-baseline gap-3">
              <span className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink-faint)] w-16" style={{ fontFamily: "var(--font-mono), monospace" }}>Email</span>
              <a href={`mailto:${business.email}`} className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors text-sm">
                {business.email}
              </a>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink-faint)] w-16" style={{ fontFamily: "var(--font-mono), monospace" }}>Studio</span>
              <span className="text-[var(--ink-muted)] text-sm">{business.address}</span>
            </div>
          </div>

          <p
            className="mt-8 text-xs italic text-[var(--ink-faint)] leading-relaxed max-w-[42ch]"
            style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
          >
            {pitch.smallprint}
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-[var(--bg-surf)] border border-[var(--rule)] p-8 sm:p-10">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-10 text-center"
                >
                  <div className="text-[10px] uppercase tracking-[0.32em] text-[var(--accent)] mb-4 flex items-center justify-center gap-3" style={{ fontFamily: "var(--font-mono), monospace" }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] pulse-soft" /> RECEIVED
                  </div>
                  <h3
                    className="text-4xl uppercase font-bold mb-4 text-[var(--ink)]"
                    style={{ fontFamily: "var(--font-display), sans-serif" }}
                  >
                    Pitch logged.
                  </h3>
                  <p className="text-[var(--ink-muted)] max-w-[40ch] mx-auto leading-relaxed text-sm">
                    The desk has your pitch for <span className="text-[var(--accent)]">&ldquo;{title}&rdquo;</span> ({format}). A reply is on its way to {email} within two to three weeks.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setTitle("");
                      setBody("");
                    }}
                    className="mt-8 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                    style={{ fontFamily: "var(--font-mono), monospace" }}
                  >
                    Send another pitch →
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  noValidate
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7"
                >
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-[10px] uppercase tracking-[0.28em] text-[var(--ink-muted)] mb-2"
                      style={{ fontFamily: "var(--font-mono), monospace" }}
                    >
                      Your name
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Mira Adachi"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-err" : undefined}
                      className="w-full bg-transparent border-b-2 border-[var(--ink-muted)]/40 text-[var(--ink)] py-3 text-lg font-bold uppercase focus:border-[var(--accent)] focus:[box-shadow:none] hover:border-[var(--accent)] transition-colors"
                      style={{ fontFamily: "var(--font-display), sans-serif" }}
                    />
                    {errors.name && (
                      <p id="name-err" className="mt-2 text-xs text-[var(--accent)] italic" style={{ fontFamily: "var(--font-serif), Georgia, serif" }}>
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[10px] uppercase tracking-[0.28em] text-[var(--ink-muted)] mb-2"
                      style={{ fontFamily: "var(--font-mono), monospace" }}
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@email.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-err" : undefined}
                      className="w-full bg-transparent border-b-2 border-[var(--ink-muted)]/40 text-[var(--ink)] py-3 text-lg font-bold uppercase focus:border-[var(--accent)] focus:[box-shadow:none] hover:border-[var(--accent)] transition-colors"
                      style={{ fontFamily: "var(--font-display), sans-serif" }}
                    />
                    {errors.email && (
                      <p id="email-err" className="mt-2 text-xs text-[var(--accent)] italic" style={{ fontFamily: "var(--font-serif), Georgia, serif" }}>
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="title"
                      className="block text-[10px] uppercase tracking-[0.28em] text-[var(--ink-muted)] mb-2"
                      style={{ fontFamily: "var(--font-mono), monospace" }}
                    >
                      Working title
                    </label>
                    <input
                      id="title"
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="The show is called…"
                      aria-invalid={!!errors.title}
                      aria-describedby={errors.title ? "title-err" : undefined}
                      className="w-full bg-transparent border-b-2 border-[var(--ink-muted)]/40 text-[var(--ink)] py-3 text-2xl font-bold uppercase focus:border-[var(--accent)] focus:[box-shadow:none] hover:border-[var(--accent)] transition-colors"
                      style={{ fontFamily: "var(--font-display), sans-serif" }}
                    />
                    {errors.title && (
                      <p id="title-err" className="mt-2 text-xs text-[var(--accent)] italic" style={{ fontFamily: "var(--font-serif), Georgia, serif" }}>
                        {errors.title}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <PitchSelector
                      id="format"
                      label="Format"
                      value={format}
                      onChange={setFormat}
                      options={FORMATS}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="body"
                      className="block text-[10px] uppercase tracking-[0.28em] text-[var(--ink-muted)] mb-2"
                      style={{ fontFamily: "var(--font-mono), monospace" }}
                    >
                      What the show is, why it has to be audio
                    </label>
                    <textarea
                      id="body"
                      value={body}
                      onChange={(e) => setBody(e.target.value)}
                      rows={5}
                      placeholder="The brief, in your own voice…"
                      className="w-full bg-[var(--bg)] border border-[var(--rule)] text-[var(--ink)] p-4 leading-relaxed focus:border-[var(--accent)] focus:[box-shadow:none] hover:border-[var(--accent)] transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="sm:col-span-2 mt-2 inline-flex items-center justify-center gap-3 bg-[var(--accent)] text-[var(--on-accent)] py-4 text-sm uppercase tracking-[0.28em] font-bold hover:bg-[var(--accent-hover)] transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--on-accent)] pulse-soft" />
                    Send the pitch
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
