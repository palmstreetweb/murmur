import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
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
          paddingBottom: 14,
          gap: 5,
        }}
      >
        <div style={{ width: 7, height: 22, background: accent }} />
        <div style={{ width: 7, height: 38, background: accent }} />
        <div style={{ width: 7, height: 30, background: accent }} />
        <div style={{ width: 7, height: 42, background: accent }} />
      </div>
    ),
    size
  );
}
