import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/catalog";
import { FinalCta } from "@/components/home/sections";
import { PageHero } from "@/components/ui/primitives";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Création de sites web et applications",
  description: `Sites vitrines, boutiques en ligne, applications web, landing pages et plateformes de formation, à Cotonou et partout au Bénin. Devis gratuit et maintenance.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd name="Services" path="/services" />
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
