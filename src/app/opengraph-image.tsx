import { ImageResponse } from "next/og";

export const alt = "Parth Chawande, Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#0a0a0a",
          color: "#fafafa",
        }}
      >
        <div style={{ fontSize: 44 }}>Parth Chawande</div>
        <div style={{ fontSize: 104, marginTop: 16 }}>Full-Stack Developer</div>
        <div style={{ fontSize: 36, marginTop: 32, color: "#a3a3a3" }}>
          React, Next.js, Node.js, Python, Django
        </div>
        <div style={{ fontSize: 36, marginTop: 12, color: "#a3a3a3" }}>
          parthc.com
        </div>
      </div>
    ),
    size,
  );
}
