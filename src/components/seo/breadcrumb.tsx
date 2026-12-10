import { breadcrumbJsonLd, jsonLdString } from "@/lib/seo";

/** Données structurées « fil d'Ariane » : Accueil › <page> */
export function BreadcrumbJsonLd({ name, path }: { name: string; path: string }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd(name, path)) }} />;
}
