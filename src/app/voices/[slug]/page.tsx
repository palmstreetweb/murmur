import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { content } from "@/lib/content";
import { business } from "@/lib/business";

export function generateStaticParams() {
  return content.voices.people.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const person = content.voices.people.find((p) => p.slug === slug);
  if (!person) return { title: business.name };
  return {
    title: `${person.name} — ${business.name}`,
    description: person.cameo,
  };
}

export default async function PersonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const person = content.voices.people.find((p) => p.slug === slug);
  if (!person) notFound();

  const idx = content.voices.people.findIndex((p) => p.slug === slug);
  const next = content.voices.people[(idx + 1) % content.voices.people.length];

  return (
    <>
      <Nav />
      <main className="flex-grow pt-[120px] sm:pt-[140px]">
        <article className="px-5 sm:px-8 pb-24">
          <div className="max-w-[1200px] mx-auto">
            <Link
              href="/#voices"
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors mb-12"
              style={{ fontFamily: "var(--font-mono), monospace" }}
            >
              ← Back to the booth
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/5] overflow-hidden lg:sticky lg:top-32">
                  <Image
                    src={person.image.src}
                    alt={person.image.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/15 to-transparent" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-[var(--ink)]" style={{ fontFamily: "var(--font-mono), monospace" }}>
                    <span>V0{idx + 1} / 0{content.voices.people.length}</span>
                    <span className="text-[var(--accent)] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] pulse-soft" />
                      ON AIR
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="text-[var(--accent)] text-[10px] uppercase tracking-[0.32em] mb-6 flex items-center gap-3" style={{ fontFamily: "var(--font-mono), monospace" }}>
                  <span className="flex items-end gap-[3px] h-4">
                    <span className="w-[3px] h-[40%] bg-[var(--accent)] eq-bar eq-bar-1" />
                    <span className="w-[3px] h-[80%] bg-[var(--accent)] eq-bar eq-bar-2" />
                    <span className="w-[3px] h-[60%] bg-[var(--accent)] eq-bar eq-bar-3" />
                  </span>
                  // VOICE.{String(idx + 1).padStart(2, "0")}
                </div>
                <h1
                  className="text-[clamp(2.4rem,6vw,5.6rem)] leading-[0.96] tracking-[-0.03em] text-[var(--ink)] uppercase font-bold mb-3"
                  style={{ fontFamily: "var(--font-display), sans-serif" }}
                >
                  {person.name}
                </h1>
                <div className="text-sm text-[var(--ink-muted)] uppercase tracking-[0.28em] mb-10" style={{ fontFamily: "var(--font-mono), monospace" }}>
                  {person.role}
                </div>

                <div className="space-y-6 text-[var(--ink-muted)] text-lg leading-[1.75] max-w-[60ch]">
                  {person.bio.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                <div className="mt-14 bg-[var(--bg-surf)] border border-[var(--rule)] p-8">
                  <h2 className="text-[10px] uppercase tracking-[0.32em] text-[var(--accent)] mb-6" style={{ fontFamily: "var(--font-mono), monospace" }}>
                    // ON.AIR.txt
                  </h2>
                  <ul className="space-y-4">
                    {person.on_air.map((f, i) => (
                      <li key={i} className="flex items-baseline gap-4 text-[var(--ink)]">
                        <span className="text-[var(--accent)] text-xs tabular-nums" style={{ fontFamily: "var(--font-mono), monospace" }}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-base leading-relaxed italic" style={{ fontFamily: "var(--font-serif), Georgia, serif" }}>
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-14 pt-10 border-t border-[var(--rule)]">
                  <div className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink-muted)] mb-3" style={{ fontFamily: "var(--font-mono), monospace" }}>
                    // NEXT.voice
                  </div>
                  <Link
                    href={`/voices/${next.slug}`}
                    className="group inline-flex items-baseline gap-4 text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                  >
                    <span
                      className="text-3xl sm:text-4xl uppercase font-bold"
                      style={{ fontFamily: "var(--font-display), sans-serif" }}
                    >
                      {next.name}
                    </span>
                    <span className="text-[var(--accent)] transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
