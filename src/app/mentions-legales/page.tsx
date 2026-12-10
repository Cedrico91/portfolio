import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { brandName, site } from "@/lib/site";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Mentions légales",
  description: `Mentions légales du site de ${site.fullName}, développeur web freelance à Cotonou : éditeur du site, hébergement et propriété intellectuelle.`,
  path: "/mentions-legales",
});

export default function LegalNoticePage() {
  return (
    <LegalPage title="Mentions" accent="légales" intro="Informations relatives à l'éditeur et à l'hébergement du site.">
      <BreadcrumbJsonLd name="Mentions légales" path="/mentions-legales" />
      <div>
        <h2>Éditeur du site</h2>
        <p>
          Le site <strong>{brandName}</strong> est édité par <strong>{site.fullName}</strong>, entrepreneur individuel basé à {site.location}.
          <br />
          E-mail : {site.email} — Téléphone : {site.phone}
          {/* À COMPLÉTER : numéro d'immatriculation (RCCM / IFU) si applicable */}
        </p>
      </div>
      <div>
        <h2>Hébergement</h2>
        <p>
          Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com.
          {/* À ADAPTER si un autre hébergeur est utilisé */}
        </p>
      </div>
      <div>
        <h2>Propriété intellectuelle</h2>
        <p>
          L&apos;ensemble des contenus (textes, visuels, logo, code) est la propriété exclusive de {site.fullName}, sauf mention contraire.
          Toute reproduction, même partielle, est interdite sans autorisation écrite préalable.
        </p>
      </div>
      <div>
        <h2>Responsabilité</h2>
        <p>
          Les informations diffusées sur ce site sont fournies à titre indicatif. L&apos;éditeur s&apos;efforce d&apos;en assurer
          l&apos;exactitude mais ne saurait être tenu responsable des erreurs ou omissions.
        </p>
      </div>
    </LegalPage>
  );
}
