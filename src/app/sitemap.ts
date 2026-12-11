import type { MetadataRoute } from "next";
import { nav } from "@/content/site";
import { abs, contentUpdated } from "@/lib/seo";

const priority: Record<string, number> = { "/": 1, "/services": 0.9, "/products": 0.9, "/products/regan-severe-duty": 0.8, "/contact": 0.8, "/trucking": 0.6 };

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(contentUpdated);
  return ["/", ...nav.map((n) => n.href), "/products/regan-severe-duty"].map((path) => ({
    url: abs(path),
    lastModified,
    changeFrequency: "monthly",
    priority: priority[path] ?? 0.5,
  }));
}
