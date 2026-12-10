import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/catalog";
import { FinalCta } from "@/components/home/sections";
import { PageHero } from "@/components/ui/primitives";
import { projects } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/portfolio" },
  title: "Portfolio — Exemples de sites et applications web",
  description: `${projects.length} exemples de sites vitrines, boutiques en ligne et applications web conçus par ${site.fullName}, développeur web à Cotonou.`,
};

export default function PortfolioPage() {
  return (
    <>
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
