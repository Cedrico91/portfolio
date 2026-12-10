import { breadcrumbJsonLd, jsonLdString } from "@/lib/seo";

/**
 * Données structurées « fil d'Ariane ».
 * Page de premier niveau : <BreadcrumbJsonLd name="Services" path="/services" />
 * Page plus profonde : <BreadcrumbJsonLd trail={[{ name: "Blog", path: "/blog" }, { name: "Article", path: "/blog/x" }]} />
 */
export function BreadcrumbJsonLd(props: { name: string; path: string } | { trail: { name: string; path: string }[] }) {
  const trail = "trail" in props ? props.trail : [{ name: props.name, path: props.path }];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd(trail)) }} />;
}
