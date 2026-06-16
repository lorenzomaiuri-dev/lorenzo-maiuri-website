// OG image generation via next/og ImageResponse.
// Test: https://lorenzomaiuri.dev/og?title=Lorenzo+Maiuri&subtitle=AI+Engineer
//
// Compatibility note: next/og uses satori + resvg-wasm internally.
// On Cloudflare Workers (OpenNext), WASM loading works when bundled correctly
// by @opennextjs/cloudflare. If the build fails or the route errors at runtime,
// fall back to static images in /public/og/.

import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BG = "#0a0b0d";
const TEAL = "#2dd4bf";
const WHITE = "#f5f5f5";
const MUTED = "#6b7280";

export function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const title = searchParams.get("title") ?? "Lorenzo Maiuri";
  const subtitle = searchParams.get("subtitle") ?? "AI Engineer & Software Consultant";
  const kind = searchParams.get("kind") ?? "default";

  return new ImageResponse(
    <div
      style={{
        width: 1200,
        height: 630,
        background: BG,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 64px",
        fontFamily: "monospace",
        position: "relative",
      }}
    >
      {/* Top hairline accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: TEAL,
        }}
      />

      {/* Header row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: TEAL, fontSize: 18, letterSpacing: "0.12em", fontWeight: 700 }}>
          LM.DEV
        </span>
        {kind === "work" && (
          <span
            style={{
              color: TEAL,
              fontSize: 13,
              letterSpacing: "0.15em",
              border: `1px solid ${TEAL}`,
              padding: "4px 12px",
              borderRadius: 2,
            }}
          >
            01 — CASE STUDY
          </span>
        )}
      </div>

      {/* Main content */}
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            color: WHITE,
            fontSize: title.length > 40 ? 56 : 68,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            fontFamily: "sans-serif",
            maxWidth: 900,
          }}
        >
          {title}
        </div>
        <div
          style={{
            color: MUTED,
            fontSize: 24,
            letterSpacing: "0.01em",
            fontFamily: "monospace",
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* Footer row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div
          style={{
            width: 32,
            height: 2,
            background: TEAL,
          }}
        />
        <span
          style={{ color: MUTED, fontSize: 14, letterSpacing: "0.08em", fontFamily: "monospace" }}
        >
          lorenzomaiuri.dev
        </span>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
