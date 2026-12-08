import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/catalog";
import { FinalCta } from "@/components/home/sections";
import { PageHero } from "@/components/ui/primitives";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: `Portfolio — ${projects.length} projets web livrés`,
  description: "Une vitrine claire, filtrable et rapide pour explorer mes projets web.",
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
