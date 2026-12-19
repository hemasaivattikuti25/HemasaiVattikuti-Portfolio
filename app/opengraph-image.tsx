import { PROFILE } from "@/content/profile";
import { ImageResponse } from "next/og";

export const alt = `${PROFILE.name} — ${PROFILE.positioning}`;
export const size = {
  width: 1200,
  height: 630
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
          backgroundColor: "#F5F3EE",
          color: "#151515",
          padding: "64px 72px",
          fontFamily: "Georgia, serif",
          borderBottom: "14px solid #111111"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(21,21,21,0.18)",
            paddingBottom: "24px"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: 28, letterSpacing: "-0.03em" }}>
            <span>HEMASAI.</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontFamily: "monospace",
              fontSize: 18,
              color: "#666660",
              letterSpacing: "0.14em"
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 9999,
                backgroundColor: "#D4FF3F",
                border: "1px solid rgba(21,21,21,0.5)"
              }}
            />
            <span>TECH APPRENTICE @ TARGET</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 19,
              letterSpacing: "0.16em",
              color: "#666660"
            }}
          >
            SOFTWARE ENGINEER · APPLIED AI · PRODUCT BUILDER
          </div>
          <div style={{ fontSize: 82, lineHeight: 0.96, letterSpacing: "-0.035em" }}>
            {PROFILE.name}
          </div>
          <div style={{ fontSize: 34, lineHeight: 1.25, color: "#666660", maxWidth: "980px" }}>
            Engineering intelligence. Building what comes next.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(21,21,21,0.18)",
            paddingTop: "24px",
            fontFamily: "monospace",
            fontSize: 18,
            color: "#151515"
          }}
        >
          <span>DRDL, DRDO · getArole.in · Mithra Life OS · Orion Movers</span>
          <span style={{ color: "#666660" }}>hemasai-vattikuti-portfolio.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
