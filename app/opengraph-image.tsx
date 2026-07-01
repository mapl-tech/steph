import { ImageResponse } from "next/og";
import { BUSINESS } from "@/lib/config";

export const alt = `${BUSINESS.name}, a home nail studio`;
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
          alignItems: "center",
          justifyContent: "center",
          background: "#271a1e",
          position: "relative",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -160,
            width: 900,
            height: 900,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 50% 40%, rgba(244,214,209,0.55), rgba(217,194,240,0.35) 45%, rgba(39,26,30,0) 70%)",
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 30,
            letterSpacing: 10,
            textTransform: "uppercase",
            color: "#e8b4ae",
          }}
        >
          A home nail studio
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 128,
            color: "#f6efe9",
            marginTop: 18,
            fontStyle: "italic",
          }}
        >
          nailmestephiee
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 34,
            color: "rgba(246,239,233,0.75)",
            marginTop: 24,
          }}
        >
          Book your hour · gel · builder · freehand art
        </div>
      </div>
    ),
    { ...size },
  );
}
