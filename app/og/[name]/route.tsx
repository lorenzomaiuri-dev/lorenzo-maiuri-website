// Social images, drawn at build time: the Cloudflare Worker can't render them on request.

import { ImageResponse } from "next/og";
import { socialImages } from "@/lib/social-images";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(socialImages).map((name) => ({ name }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const { title, subtitle } = socialImages[name];

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "60px 70px",
        background: "#1f4a7a",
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
