// Social image. Test: /og?title=Lorenzo+Maiuri&subtitle=AI+%26+Platform+Engineer
//
// next/og uses satori + resvg-wasm. On Cloudflare Workers the WASM is bundled by
// @opennextjs/cloudflare. If the route fails there, use static images in /public/og/.

import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { ROLE, SITE_NAME } from "@/lib/site";

export const runtime = "edge";

export function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const title = (searchParams.get("title") ?? SITE_NAME).slice(0, 80);
  const subtitle = (searchParams.get("subtitle") ?? ROLE).slice(0, 120);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "60px 70px",
        background: "#1d6b58",
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          fontSize: title.length > 24 ? 92 : 128,
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: "-0.045em",
        }}
      >
        {title}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 34 }}>
        <span>{subtitle}</span>
        <span>lorenzomaiuri.dev</span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
