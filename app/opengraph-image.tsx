import { ImageResponse } from "next/og";
import { SITE_URL } from "@/lib/site";
import { tx } from "@/lib/sprache";

export const alt =
  tx("KI-Berufs-Puzzle: Was kann KI in deinem Beruf, und was bleibt menschlich?", "AI Jobs Puzzle: What can AI do in your job, and what stays human?");
export const dynamic = "force-static";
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
          justifyContent: "space-between",
          background: "#faf8ff",
          color: "#231c4a",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#5b43b8" }}>
          {tx("KI-Berufs-Puzzle", "AI Jobs Puzzle")}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 74,
            fontWeight: 700,
            lineHeight: 1.05,
            maxWidth: 980,
          }}
        >
          {tx("Was kann KI in deinem Beruf? Und was bleibt menschlich?", "What can AI do in your job? And what stays human?")}
        </div>
        <div style={{ display: "flex", gap: 24, fontSize: 30 }}>
          <div
            style={{
              display: "flex",
              padding: "14px 28px",
              background: "#fbe7d6",
              color: "#5b43b8",
            }}
          >
            {tx("Mensch", "Human")}
          </div>
          <div
            style={{
              display: "flex",
              padding: "14px 28px",
              background: "#dcebf8",
              color: "#33484d",
            }}
          >
            {tx("KI", "AI")}
          </div>
          <div style={{ display: "flex", color: "#6a6258", marginLeft: "auto" }}>
            {SITE_URL.replace(/^https?:\/\//, "")}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
