import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Politique de confidentialité" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Politique de" accent="confidentialité" intro="Comment vos données personnelles sont collectées et utilisées.">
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
        <h2>Cookies</h2>
        <p>Ce site n&apos;utilise pas de cookies publicitaires ni de traceurs tiers.</p>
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
