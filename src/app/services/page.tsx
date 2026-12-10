import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/catalog";
import { FinalCta } from "@/components/home/sections";
import { PageHero } from "@/components/ui/primitives";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services — Création de sites web, applications et solutions digitales",
  description: "Création de sites vitrines, boutiques en ligne, applications web, landing pages et plateformes de formation à Cotonou et partout au Bénin. Maintenance incluse.",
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
