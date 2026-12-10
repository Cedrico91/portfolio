import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Autorise tous les moteurs de recherche et leur indique le plan du site */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
    host: site.url,
  };
}
