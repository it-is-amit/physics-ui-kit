import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        background: "#F4F1EA",
        color: "#0E0E10",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        width: "100%",
        height: "100%",
        fontFamily: "Arial",
      }}
    >
      <div style={{ display: "flex", fontSize: 28, fontWeight: 800 }}>Kinetix UI</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", fontSize: 86, fontWeight: 900, letterSpacing: -5 }}>
          UI that has weight.
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#6B675F" }}>
          Physics-based React components.
        </div>
      </div>
      <div style={{ display: "flex", gap: 14, fontSize: 22 }}>
        <span
          style={{
            background: "#D7F36B",
            border: "2px solid #0E0E10",
            borderRadius: 999,
            padding: "12px 20px",
          }}
        >
          Matter
        </span>
        <span
          style={{
            background: "#C9B8FF",
            border: "2px solid #0E0E10",
            borderRadius: 999,
            padding: "12px 20px",
          }}
        >
          Motion
        </span>
        <span
          style={{
            background: "#A8D8FF",
            border: "2px solid #0E0E10",
            borderRadius: 999,
            padding: "12px 20px",
          }}
        >
          TypeScript
        </span>
      </div>
    </div>,
    size,
  );
}
