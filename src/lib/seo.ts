import type { Metadata } from "next";

// NEXT_PUBLIC_SITE_URL wins; on Vercel the production domain is used automatically.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3111")
).replace(/\/$/, "");

export const abs = (path: string) => `${siteUrl}${path === "/" ? "" : path}`;

/** Per-page metadata: title, description, canonical, and matching Open Graph / Twitter tags. */
export function pageMetadata({ title, description, path, absoluteTitle = false }: { title: string; description: string; path: string; absoluteTitle?: boolean }): Metadata {
  const full = absoluteTitle ? title : `${title} | Regan HD`;
  // A page-level openGraph object replaces the root one, so the share image must be repeated here.
  const image = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Regan HD: complete brake solutions for heavy-duty trucks. Assembled in Canada. Built for North America." };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    // Single English edition for Canada and the US: self-referencing hreflang plus x-default.
    alternates: { canonical: path, languages: { "en-CA": path, "en-US": path, "x-default": path } },
    openGraph: { title: full, description, url: path, type: "website", locale: "en_CA", siteName: "Regan HD", images: [image] },
    twitter: { card: "summary_large_image", title: full, description, images: [image.url] },
  };
}

/** BreadcrumbList for inner pages. */
export function breadcrumb(name: string, path: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
      { "@type": "ListItem", position: 2, name, item: abs(path) },
    ],
  };
}

/** Date the site content was last reviewed against the client catalogue (freshness signal). */
export const contentUpdated = "2026-12-11";

/** WebPage node for a page: ties it to the site and organization, with a modified date for freshness. */
export function webPage({ name, path, description, type = "WebPage", image }: { name: string; path: string; description: string; type?: string; image?: string }) {
  return {
    "@type": type,
    "@id": `${abs(path)}#webpage`,
    url: abs(path),
    name,
    description,
    inLanguage: "en-CA",
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    publisher: { "@id": `${siteUrl}/#organization` },
    dateModified: contentUpdated,
    ...(image ? { primaryImageOfPage: { "@type": "ImageObject", url: abs(image) } } : {}),
  };
}
