import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ background: "#0B0B0C", color: "#F5F2EA", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px", width: "100%", height: "100%", fontFamily: "Arial" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 800 }}><span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 34, height: 34, borderRadius: 10, background: "#FF4B1F", color: "white" }}>K</span>Kinetix<span style={{ color: "#FF4B1F" }}>.</span></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}><div style={{ display: "flex", fontSize: 86, letterSpacing: -5 }}>Interfaces that land.</div><div style={{ display: "flex", fontSize: 28, color: "#9A978F" }}>Spring-powered React components.</div></div>
      <div style={{ display: "flex", gap: 14, fontSize: 22 }}>{["Springs", "Gestures", "TypeScript"].map((label, index) => <span key={label} style={{ background: index === 0 ? "#FF4B1F" : "#1B1B1E", border: "1px solid #FFFFFF26", borderRadius: 999, padding: "12px 20px", color: index === 0 ? "white" : "#F5F2EA" }}>{label}</span>)}</div>
    </div>,
    size,
  );
}
