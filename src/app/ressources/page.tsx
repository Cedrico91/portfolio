import type { Metadata } from "next";
import { ResourcesBrowser } from "@/components/resources-browser";
import { PageHero } from "@/components/ui/primitives";

export const metadata: Metadata = {
  alternates: { canonical: "/ressources" },
  title: "Ressources gratuites — formations & outils web",
  description: "Formations, outils et solutions que je partage librement pour vous aider à avancer dans vos projets web.",
};

export default function ResourcesPage() {
  return (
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
  );
}
