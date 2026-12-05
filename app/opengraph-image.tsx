import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "72px", background: "#F6F5F0", color: "#1E1D1B", position: "relative", overflow: "hidden" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 680 }}>
        <div style={{ fontSize: 24, letterSpacing: 6, textTransform: "uppercase", color: "#80674F" }}>Conversations · Ideas · Writing</div>
        <div style={{ fontSize: 88, lineHeight: 1, letterSpacing: -5, fontFamily: "Georgia, serif" }}>Umair Farooq</div>
        <div style={{ fontSize: 29, lineHeight: 1.4, color: "#5C5852" }}>Good questions make for better conversations.</div>
      </div>
      <div style={{ position: "absolute", right: -130, bottom: -280, width: 620, height: 620, borderRadius: 999, border: "1px solid #B89B7A", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 440, height: 440, borderRadius: 999, border: "1px solid #B89B7A", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Georgia, serif", fontSize: 120, letterSpacing: -12, color: "#493A2D" }}>UF</div>
      </div>
    </div>,
    size,
  );
}
