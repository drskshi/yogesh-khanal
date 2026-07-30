import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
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
          backgroundColor: "#0B0B0C",
          borderRadius: 8,
          border: "1px solid #D4AF37",
          color: "#D4AF37",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: 0.5,
        }}
      >
        YK
      </div>
    ),
    { ...size }
  );
}
