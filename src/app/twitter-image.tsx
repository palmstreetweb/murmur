import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const alt = `${business.name} — audio storytelling studio`;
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
        <div style={{ display: "flex", alignItems: "flex-end", gap: 6, color: accent, fontSize: 16, letterSpacing: "0.32em", textTransform: "uppercase", fontFamily: "monospace" }}>
          <div style={{ width: 8, height: 18, background: accent }} />
          <div style={{ width: 8, height: 30, background: accent }} />
          <div style={{ width: 8, height: 22, background: accent }} />
          <div style={{ width: 8, height: 34, background: accent }} />
          <span style={{ marginLeft: 12 }}>{business.name}</span>
        </div>
        <div style={{ marginTop: "auto", marginBottom: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontSize: 110, fontWeight: 800, lineHeight: 0.92, letterSpacing: "-0.03em", textTransform: "uppercase", color: ink }}>
            Audio for the
          </div>
          <div style={{ fontSize: 110, fontWeight: 800, lineHeight: 0.92, letterSpacing: "-0.03em", textTransform: "uppercase", color: accent, fontStyle: "italic" }}>
            second half of the night.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", color: inkMuted, fontSize: 18, fontFamily: "monospace" }}>
          <span>{new URL(business.url).hostname}</span>
          <span style={{ color: accent, letterSpacing: "0.28em", textTransform: "uppercase", fontSize: 14 }}>
            Portland · 2019
          </span>
        </div>
      </div>
    ),
    size
  );
}
