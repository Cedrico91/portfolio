import type { Metadata } from "next";
import { ResourcesBrowser } from "@/components/resources-browser";
import { PageHero } from "@/components/ui/primitives";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { resources } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Ressources gratuites pour votre site web",
  description: `Formations, outils et guides gratuits partagés par ${site.fullName} pour vous aider à créer et gérer votre site internet.`,
  path: "/ressources",
  noindex: resources.length === 0,
});

export default function ResourcesPage() {
  return (
    <>
      <BreadcrumbJsonLd name="Ressources" path="/ressources" />
      <PageHero
        badge="Ressources"
        title="Outils &"
        accent="Guides"
        subtitle="Formations, outils et solutions que je partage librement pour vous aider à avancer dans vos projets web."
      >
        <div className="mt-8">
          <ResourcesBrowser />
        </div>
      </PageHero>
    </>
  );
}
