import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactWizard } from "@/components/contact-wizard";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Devis gratuit pour votre site internet",
  description: `Décrivez votre projet de site internet ou d'application en quelques étapes et recevez un devis gratuit sous 24 heures, à Cotonou ou à distance.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="-mt-24 min-h-screen bg-surface-alt px-6 pb-24 pt-40">
      <BreadcrumbJsonLd name="Contact" path="/contact" />
      <h1 className="sr-only">Demander un devis gratuit pour votre site internet</h1>
      <Suspense fallback={<div className="mx-auto h-[600px] max-w-4xl animate-pulse rounded-[2.5rem] bg-white" />}>
        <ContactWizard />
      </Suspense>
    </div>
  );
}
