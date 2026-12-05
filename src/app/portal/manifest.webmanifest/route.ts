import { NextResponse } from "next/server";

const manifest = {
  name: "Boring Portal",
  short_name: "Portal",
  description: "Boring PE, on your phone.",
  start_url: "/portal",
  scope: "/portal",
  display: "standalone",
  background_color: "#020617",
  theme_color: "#020617",
  icons: [
    { src: "/portal-icon-192.png?v=2", sizes: "192x192", type: "image/png" },
    { src: "/portal-icon-512.png?v=2", sizes: "512x512", type: "image/png" },
    { src: "/portal-icon-maskable.png?v=2", sizes: "512x512", type: "image/png", purpose: "maskable" },
  ],
};

export function GET() {
  return NextResponse.json(manifest, {
    headers: {
      "Content-Type": "application/manifest+json; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
