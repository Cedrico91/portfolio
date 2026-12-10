import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Politique de confidentialité",
  description: `Comment le site de ${site.fullName} collecte, utilise et protège vos données personnelles, et comment gérer vos préférences de cookies.`,
  path: "/confidentialite",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Politique de" accent="confidentialité" intro="Comment vos données personnelles sont collectées et utilisées.">
      <BreadcrumbJsonLd name="Confidentialité" path="/confidentialite" />
      <div>
        <h2>Données collectées</h2>
        <p>
          Lorsque vous remplissez le formulaire de projet, les informations saisies (nom, e-mail, téléphone, description du projet)
          ne sont pas stockées sur ce site : elles sont transmises directement par WhatsApp ou par e-mail, selon votre choix.
        </p>
      </div>
      <div>
        <h2>Utilisation</h2>
        <p>
          Ces informations servent uniquement à répondre à votre demande et à établir un devis. Elles ne sont jamais revendues
          ni transmises à des tiers.
        </p>
      </div>
      <div>
        <h2>Cookies et mesure d&apos;audience</h2>
        <p>
          Avec votre accord, ce site utilise Google Analytics pour mesurer sa fréquentation : pages consultées, durée de visite,
          type d&apos;appareil et pays d&apos;origine. Ces statistiques sont anonymes et servent uniquement à améliorer le site.
        </p>
        <p>
          Aucun cookie de mesure n&apos;est déposé tant que vous n&apos;avez pas cliqué sur « Accepter ». Si vous refusez, le site
          fonctionne normalement. Votre choix est conservé dans votre navigateur ; vous pouvez le modifier à tout moment avec le
          lien « Gérer les cookies » en bas de chaque page.
        </p>
        <p>Ce site n&apos;utilise aucun cookie publicitaire.</p>
      </div>
      <div>
        <h2>Vos droits</h2>
        <p>
          Vous pouvez demander l&apos;accès, la rectification ou la suppression de vos données à tout moment en écrivant à{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-primary hover:underline">
            {site.email}
          </a>
          .
        </p>
      </div>
    </LegalPage>
  );
}
