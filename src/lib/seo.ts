import type { Metadata } from "next";
import { site } from "@/lib/site";

/**
 * Métadonnées d'une page : titre, description, URL canonique et aperçu de partage
 * propres à la page (sinon chaque page partagerait le titre de l'accueil).
 *
 * Règles (checklist claude-seo / Google) :
 * - titre de page ≤ ~45 caractères (le site ajoute « | Cédric ADIKO ») ;
 * - description 120-160 caractères, unique par page ;
 * - `noindex` pour les pages encore vides (contenu « mince »).
 */
export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: `${site.fullName} — Création de sites internet`,
      url: path,
      title: `${title} | ${site.fullName}`,
      description,
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.fullName}`, description },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Sérialise des données structurées pour une balise <script type="application/ld+json"> */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Fil d'Ariane (BreadcrumbList) : Accueil › … › page */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  const items = [{ name: "Accueil", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: new URL(it.path, site.url).toString(),
    })),
  };
}
