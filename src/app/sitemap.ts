import type { MetadataRoute } from "next";

const PAGES = ["", "/boring-marrow", "/impact-marrow", "/media", "/connect", "/career", "/legal", "/why-boring"];

/** The public pages of boringpe.com, for search engines. The portal is never listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({ url: `https://boringpe.com${p}`, changeFrequency: "monthly", priority: p ? 0.7 : 1 }));
}
