import type { MetadataRoute } from "next";
import { posts as blogPosts } from "@/content/blog";
import { resources } from "@/lib/data";
import { site } from "@/lib/site";

/** Plan du site pour Google : https://<domaine>/sitemap.xml */
const routes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/portfolio", priority: 0.9, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/a-propos", priority: 0.7, changeFrequency: "yearly" },
  // Les pages encore vides sont en noindex : on ne les propose pas à Google
  ...(blogPosts.length ? [{ path: "/blog", priority: 0.6, changeFrequency: "weekly" as const }] : []),
  ...(resources.length ? [{ path: "/ressources", priority: 0.5, changeFrequency: "monthly" as const }] : []),
  { path: "/mentions-legales", priority: 0.2, changeFrequency: "yearly" },
  { path: "/confidentialite", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = routes.map(({ path, priority, changeFrequency }) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency,
    priority,
  }));
  const articles: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: new URL(`/blog/${post.slug}`, site.url).toString(),
    lastModified: post.updated ?? post.date,
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  return [...pages, ...articles];
}
