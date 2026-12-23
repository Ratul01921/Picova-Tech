import { ImageResponse } from "next/og";

export const alt = "Picova Tech — Build · Innovate · Grow";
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
          padding: "72px",
          background:
            "radial-gradient(circle at 82% 24%, rgba(22, 217, 232, 0.22), transparent 44%), radial-gradient(circle at 18% 82%, rgba(139, 92, 246, 0.24), transparent 48%), #050B1C",
          color: "#FFFFFF",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Top brand row */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <svg width="56" height="62" viewBox="0 0 100 112" fill="none">
            <rect x="8" y="6" width="38" height="38" rx="8" fill="#16D9E8" />
            <path d="M54 6 H60 C80 6 95 21 95 39 C95 41.8 92.8 44 90 44 H58 C55.8 44 54 42.2 54 40 V6 Z" fill="#FF8738" />
            <rect x="8" y="52" width="38" height="54" rx="8" fill="#8B5CF6" />
            <path d="M54 56 C54 53.8 55.8 52 58 52 H90 C92.8 52 95 54.2 95 57 C95 75 80 90 60 90 H54 V56 Z" fill="#2563EB" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "34px", fontWeight: 700, letterSpacing: "-0.02em" }}>
              Picova Tech
            </span>
            <span style={{ fontSize: "15px", letterSpacing: "0.24em", color: "#93A7C9", marginTop: "4px" }}>
              BUILD · INNOVATE · GROW
            </span>
          </div>
        </div>

        {/* Main headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            We Build Digital Experiences That Move Businesses Forward.
          </div>
          <div style={{ fontSize: "24px", color: "#93A7C9", marginTop: "24px", lineHeight: 1.4 }}>
            Web Development · Mobile Apps · Custom Software · UI/UX Design · AI &amp; Automation
          </div>
        </div>

        {/* Footer URL */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148, 179, 232, 0.2)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#16D9E8",
          }}
        >
          <span>picovatech.com</span>
          <span style={{ color: "#93A7C9" }}>Bangladesh</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
