import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactWizard } from "@/components/contact-wizard";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Démarrer un projet — Demandez votre devis gratuit",
  description: "Décrivez votre projet en quelques étapes et recevez un devis gratuit sous 24 heures.",
};

export default function ContactPage() {
  return (
    <div className="-mt-24 min-h-screen bg-surface-alt px-6 pb-24 pt-40">
      <Suspense fallback={<div className="mx-auto h-[600px] max-w-4xl animate-pulse rounded-[2.5rem] bg-white" />}>
        <ContactWizard />
      </Suspense>
    </div>
  );
}
