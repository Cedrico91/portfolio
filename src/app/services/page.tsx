import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/catalog";
import { FinalCta } from "@/components/home/sections";
import { PageHero } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Services — Création de sites web, applications et solutions digitales",
  description: "Sites vitrines, boutiques en ligne, applications web, landing pages, plateformes de formation et maintenance.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge="Expertise"
        title="Mes"
        accent="Services"
        subtitle="Des prestations professionnelles sur mesure pour vos besoins digitaux, du design au développement."
      />
      <CatalogBrowser kind="services" />
      <FinalCta />
    </>
  );
}
