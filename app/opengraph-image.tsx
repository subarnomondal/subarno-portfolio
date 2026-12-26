import { ImageResponse } from "next/og";

export const alt =
  "Subarno Mondal (Rivu) — AI/ML Engineer & Software Developer Portfolio, IEM Kolkata";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#08090d",
          padding: "56px 68px",
          color: "#f2f1ea",
          fontFamily: "sans-serif",
          borderTop: "6px solid #d8ff2a",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: 4,
            color: "#00f0ff",
          }}
        >
          <span>SUBARNO // M · RIVU</span>
          <span style={{ color: "#d8ff2a" }}>IEM KOLKATA · 2027</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 92,
              fontWeight: 900,
              lineHeight: 0.95,
              letterSpacing: -2,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>SUBARNO</span>
            <span style={{ color: "#d8ff2a" }}>MONDAL</span>
          </div>
          <div style={{ fontSize: 30, color: "#cbd5e1", maxWidth: 920 }}>
            AI/ML Engineer · Software Developer · Local Agents &amp; Full-Stack
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 16,
            fontSize: 20,
            letterSpacing: 2,
          }}
        >
          {[
            { label: "INTERVIEW AI · 92%", color: "#d8ff2a" },
            { label: "CLIO VTUBER", color: "#00f0ff" },
            { label: "CURSORPILOT", color: "#ff2a6d" },
            { label: "IRONFORGE GYM", color: "#f2f1ea" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                padding: "10px 18px",
                border: `2px solid ${item.color}`,
                color: item.color,
                display: "flex",
              }}
            >
              {item.label}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
