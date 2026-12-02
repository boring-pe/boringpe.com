import type { MetadataRoute } from "next";

/** Installed from a phone, the portal opens as its own app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Boring Portal",
    short_name: "Portal",
    description: "Boring PE, on your phone.",
    start_url: "/portal",
    scope: "/portal",
    display: "standalone",
    background_color: "#020617",
    theme_color: "#020617",
    icons: [
      { src: "/portal-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/portal-icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/portal-icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
