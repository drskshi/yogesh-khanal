import { ImageResponse } from "next/og";

export const alt = "Yogesh Khanal — Business Development & Hospitality Leader";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Styled OG image fallback (no external asset required).
 * Replace this file with a static opengraph-image.png later if desired.
 */
export default function OpenGraphImage() {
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
          backgroundColor: "#0B0B0C",
          backgroundImage:
            "radial-gradient(ellipse at 20% 20%, rgba(212,175,55,0.25), transparent 55%), radial-gradient(ellipse at 80% 80%, rgba(212,175,55,0.15), transparent 50%)",
          color: "#F5F5F4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 72,
            height: 72,
            borderRadius: 999,
            border: "1px solid rgba(212,175,55,0.6)",
            background: "rgba(212,175,55,0.12)",
            color: "#D4AF37",
            fontSize: 24,
            fontWeight: 700,
            marginBottom: 36,
          }}
        >
          YK
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            letterSpacing: -1.5,
            lineHeight: 1.1,
            marginBottom: 16,
          }}
        >
          Yogesh Khanal
        </div>
        <div
          style={{
            fontSize: 28,
            color: "#D4AF37",
            fontWeight: 500,
            marginBottom: 20,
          }}
        >
          Business Development & Hospitality Leader
        </div>
        <div style={{ fontSize: 22, color: "#A1A1AA", maxWidth: 800 }}>
          Building relationships, leading teams, and delivering results — on the
          floor and in the boardroom.
        </div>
      </div>
    ),
    { ...size }
  );
}
