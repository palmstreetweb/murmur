import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const { bg, accent } = business.brand;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: bg,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: 38,
          gap: 14,
        }}
      >
        <div style={{ width: 18, height: 60, background: accent }} />
        <div style={{ width: 18, height: 110, background: accent }} />
        <div style={{ width: 18, height: 84, background: accent }} />
        <div style={{ width: 18, height: 120, background: accent }} />
      </div>
    ),
    size
  );
}
