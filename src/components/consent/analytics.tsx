"use client";

import { useEffect } from "react";
import Script from "next/script";
import { useConsent } from "@/lib/consent";

/**
 * Google Analytics 4, chargé uniquement après « Accepter » dans le bandeau cookies.
 * Identifiant de mesure : variable d'environnement NEXT_PUBLIC_GA_ID (ex. G-ABC123XYZ).
 * Sans identifiant, rien n'est chargé (le bandeau fonctionne quand même).
 */
const rawId = process.env.NEXT_PUBLIC_GA_ID ?? "";
const GA_ID = /^G-[A-Z0-9]+$/.test(rawId) ? rawId : null;

/** Supprime les cookies _ga déposés par Google Analytics */
function clearAnalyticsCookies() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!name.startsWith("_ga")) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

export function Analytics() {
  const consent = useConsent();

  // Si le visiteur retire son accord en cours de visite : on coupe la mesure et on efface les cookies
  useEffect(() => {
    if (!GA_ID) return;
    const w = window as unknown as Record<string, unknown>;
    if (consent === "denied") {
      w[`ga-disable-${GA_ID}`] = true;
      clearAnalyticsCookies();
    } else if (consent === "granted") {
      w[`ga-disable-${GA_ID}`] = false;
    }
  }, [consent]);

  if (!GA_ID || consent !== "granted") return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
