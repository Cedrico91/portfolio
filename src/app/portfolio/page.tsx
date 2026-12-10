import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/catalog";
import { FinalCta } from "@/components/home/sections";
import { PageHero } from "@/components/ui/primitives";
import { projects } from "@/lib/data";
import { site } from "@/lib/site";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio : exemples de sites web",
  description: `${projects.length} exemples de sites vitrines, boutiques en ligne et applications web conçus par ${site.fullName}, développeur web freelance à Cotonou.`,
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <BreadcrumbJsonLd name="Portfolio" path="/portfolio" />
      <PageHero
        badge="Portfolio"
        title="Mes"
        accent="Réalisations"
        subtitle="Une vitrine claire, filtrable et rapide pour explorer mes projets web."
      />
      <CatalogBrowser kind="projects" />
      <FinalCta />
    </>
  );
}
