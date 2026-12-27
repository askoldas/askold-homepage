import type { Metadata } from "next";

export const siteOrigin = "https://askold.me";
export const siteIndexable = process.env.SITE_INDEXABLE === "true";
export function pageMetadata(title: string, description: string, path: string, imagePath = "/opengraph-image"): Metadata {
  const imageAlt = `${title} · Askold Makrikov`;
  return {
    title: `${title} | Askold Makrikov`, description,
    alternates: { canonical: `${siteOrigin}${path}` },
    openGraph: { title, description, url: `${siteOrigin}${path}`, siteName: "Askold Makrikov", locale: "en_US", type: "website", images: [{ url: imagePath, width: 1200, height: 630, alt: imageAlt }] },
    twitter: { card: "summary_large_image", title, description, images: [imagePath] },
  };
}
export function jsonLd(value: unknown) { return JSON.stringify(value).replace(/</g, "\\u003c"); }
