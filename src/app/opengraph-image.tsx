import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// next/og renders outside the CSS cascade, so the Console tokens are mirrored here.
const tokens = {
  paper: "#0d1013",
  ink: "#eceff2",
  muted: "#9da2a8",
  accent: "#f7b83d",
};

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: tokens.paper,
          padding: 80,
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 500,
            color: tokens.ink,
            marginBottom: 24,
          }}
        >
          DocQuery
        </div>
        <div
          style={{
            fontSize: 32,
            color: tokens.muted,
            textAlign: "center",
            maxWidth: 800,
          }}
        >
          Ask your documents, get sentence-level answers
        </div>
        <div
          style={{
            width: 4,
            height: 120,
            backgroundColor: tokens.accent,
            marginTop: 48,
            opacity: 0.6,
          }}
        />
      </div>
    ),
    { ...size },
  );
}
