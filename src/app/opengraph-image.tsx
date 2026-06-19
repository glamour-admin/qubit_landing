import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

export const alt = "Qubit Innovations — Advanced Solutions at the Frontier of IT";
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
          padding: "80px",
          background:
            "radial-gradient(ellipse at 70% 40%, rgba(0,221,226,0.18) 0%, transparent 60%), #0d1140",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#00dde2",
            fontSize: 26,
            letterSpacing: 6,
            fontWeight: 600,
          }}
        >
          <div style={{ width: 40, height: 2, background: "#00dde2" }} />
          {SITE_NAME.toUpperCase()}
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            marginTop: 28,
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.05,
            maxWidth: 900,
          }}
        >
          <span>Advanced Solutions at the&nbsp;</span>
          <span style={{ color: "#00dde2" }}>Frontier&nbsp;</span>
          <span>of IT</span>
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 30,
            color: "rgba(255,255,255,0.7)",
            maxWidth: 820,
          }}
        >
          Custom software, mobile apps, Spring Boot backends, and AI automation.
        </div>
      </div>
    ),
    size,
  );
}
