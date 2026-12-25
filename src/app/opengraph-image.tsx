import { ImageResponse } from "next/og";

export const alt = "StudyMate AI. Belajar lebih pintar, bukan lebih keras.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0b1020", color: "#f8fafc" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 40 }}>
        <svg width="72" height="72" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#7c3aed" /><path d="M16 12.5 7.5 8.5v11L16 23.5l8.5-4v-11zM16 12.5v11" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" /></svg>
        StudyMate AI
      </div>
      <div style={{ display: "flex", fontSize: 84, lineHeight: 1.1, maxWidth: 960 }}>Belajar lebih pintar, bukan lebih keras.</div>
    </div>,
    size,
  );
}
