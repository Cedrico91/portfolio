"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";
import { onConsentBannerOpen, openConsentBanner, saveConsent, useConsent, type Consent } from "@/lib/consent";

/** Bandeau cookies en bas de l'écran, affiché tant que le visiteur n'a pas choisi */
export function CookieBanner() {
  const consent = useConsent();
  const [reopened, setReopened] = useState(false);

  useEffect(() => onConsentBannerOpen(() => setReopened(true)), []);

  // `undefined` = choix pas encore lu (rendu serveur) : on n'affiche rien pour éviter un flash
  const open = consent === null || reopened;

  if (!open) return null;

  const choose = (value: Consent) => {
    saveConsent(value);
    setReopened(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Consentement aux cookies"
      className="fixed inset-x-0 bottom-0 z-[70] animate-cookie-in border-t border-line bg-white shadow-[0_-10px_40px_rgba(11,31,68,0.08)]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-5 py-5 md:flex-row md:items-center md:justify-between md:gap-10 md:px-10">
        <div className="flex items-start gap-3">
          <Cookie aria-hidden size={22} className="mt-0.5 shrink-0 text-primary" />
          <p className="text-[14px] leading-relaxed text-body md:text-[15px]">
            Ce site utilise des cookies pour analyser le trafic et améliorer votre expérience. En continuant, vous acceptez
            notre utilisation des cookies.{" "}
            <Link href="/confidentialite" className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover">
              En savoir plus
            </Link>
          </p>
        </div>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => choose("denied")}
            className="flex-1 rounded-xl border border-line bg-white px-6 py-3 text-[14px] font-semibold text-body transition-colors hover:border-primary/40 hover:text-ink md:flex-none"
          >
            Refuser
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className="flex-1 rounded-xl bg-primary px-7 py-3 text-[14px] font-bold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary-hover md:flex-none"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}

/** Lien « Gérer les cookies » (pied de page) pour changer d'avis à tout moment */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentBanner} className={className}>
      Gérer les cookies
    </button>
  );
}
