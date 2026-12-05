import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  applicationName: "Boring Portal",
  appleWebApp: { capable: true, title: "Boring Portal", statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: "/portal-icon-192.png?v=2", sizes: "192x192", type: "image/png" },
      { url: "/portal-icon-512.png?v=2", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/portal-icon-180.png?v=2", sizes: "180x180" }],
  },
  manifest: "/portal/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function PortalRootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
