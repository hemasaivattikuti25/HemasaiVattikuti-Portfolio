import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#111111",
          color: "#F8F7F2",
          fontSize: 18,
          fontFamily: "Georgia, serif",
          letterSpacing: "-0.04em"
        }}
      >
        <span>H</span>
        <span style={{ color: "#D4FF3F" }}>.</span>
      </div>
    ),
    { ...size }
  );
}
