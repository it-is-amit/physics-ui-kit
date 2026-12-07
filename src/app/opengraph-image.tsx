import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ background: "#F7F8FA", color: "#111827", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px", width: "100%", height: "100%", fontFamily: "Arial" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 800 }}><span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 34, height: 34, borderRadius: 10, background: "#F04A23", color: "white" }}>K</span>Kinetix<span style={{ color: "#F04A23" }}>.</span></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}><div style={{ display: "flex", fontSize: 86, fontWeight: 800, letterSpacing: -5 }}>The component library.</div><div style={{ display: "flex", fontSize: 28, color: "#647184" }}>Spring-powered React components.</div></div>
      <div style={{ display: "flex", gap: 14, fontSize: 22 }}>{["Controls", "Overlays", "Gestures"].map((label, index) => <span key={label} style={{ background: index === 0 ? "#F04A23" : "#FFFFFF", border: "1px solid #C6CED8", borderRadius: 999, padding: "12px 20px", color: index === 0 ? "white" : "#111827" }}>{label}</span>)}</div>
    </div>,
    size,
  );
}
