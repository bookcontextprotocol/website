import { ImageResponse } from "next/og";

export const alt = "Book Context Protocol — Licensed book retrieval for AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0a",
          color: "#e5e5e5",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "20px",
              height: "20px",
              backgroundColor: "#22c55e",
            }}
          />
          <div style={{ fontSize: 28, letterSpacing: "-0.02em" }}>BCP</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: 900 }}>
          <div style={{ fontSize: 72, fontWeight: 600, lineHeight: 1.05, letterSpacing: "-0.04em" }}>
            Book Context Protocol
          </div>
          <div style={{ fontSize: 32, lineHeight: 1.4, color: "#8a8a8a" }}>
            Licensed, citable retrieval for books, papers, and deep reference material — built for AI.
          </div>
        </div>

        <div style={{ fontSize: 24, color: "#8a8a8a" }}>bookcontextprotocol.com</div>
      </div>
    ),
    { ...size }
  );
}
