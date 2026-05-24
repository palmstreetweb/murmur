import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const alt = `${business.name} — ${business.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const { accent, bg, ink, inkMuted } = business.brand;
  return new ImageResponse(
    (
      <div
        style={{
          background: bg,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "70px 80px",
          color: ink,
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", color: inkMuted, fontSize: 16, letterSpacing: "0.32em", textTransform: "uppercase", fontFamily: "monospace" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 6 }}>
            <div style={{ width: 8, height: 18, background: accent }} />
            <div style={{ width: 8, height: 30, background: accent }} />
            <div style={{ width: 8, height: 22, background: accent }} />
            <div style={{ width: 8, height: 34, background: accent }} />
            <span style={{ marginLeft: 14, color: accent }}>{business.name} · PORTLAND</span>
          </div>
          <span>EST. 2019</span>
        </div>

        {/* Kinetic headline */}
        <div style={{ marginTop: "auto", marginBottom: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontSize: 168, fontWeight: 800, lineHeight: 0.88, letterSpacing: "-0.04em", textTransform: "uppercase", color: ink }}>
            Listen
          </div>
          <div style={{ fontSize: 168, fontWeight: 800, lineHeight: 0.88, letterSpacing: "-0.04em", textTransform: "uppercase", color: accent, fontStyle: "italic" }}>
            closely.
          </div>
          <div style={{ fontSize: 28, color: inkMuted, marginTop: 16, fontFamily: "monospace", letterSpacing: "0.16em", textTransform: "uppercase" }}>
            Loudly is for the wrong rooms.
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", color: inkMuted, fontSize: 18, fontFamily: "monospace" }}>
          <span>{new URL(business.url).hostname}</span>
          <span style={{ color: accent, letterSpacing: "0.28em", textTransform: "uppercase", fontSize: 14 }}>
            5 shows · 3M+ downloads
          </span>
        </div>
      </div>
    ),
    size
  );
}
