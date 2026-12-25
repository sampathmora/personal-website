import { ImageResponse } from "next/og";

export const alt = "Sampath Mora — Staff Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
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
          background: "#f3efe6",
          color: "#17140f",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#6b645a",
          }}
        >
          <span>Staff Software Engineer</span>
          <span>Atlanta, GA</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 92,
              lineHeight: 0.95,
              letterSpacing: -2,
            }}
          >
            Sampath Mora
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 30,
              color: "#6b645a",
              maxWidth: 860,
            }}
          >
            Full-stack software engineer building end-to-end web applications
            with clean, scalable architecture.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#8a4330",
          }}
        >
          2026 Corporate Breakout Performer · Insight Global
        </div>
      </div>
    ),
    size,
  );
}
