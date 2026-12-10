"use client";

import { useSyncExternalStore } from "react";

/**
 * Choix du visiteur sur les cookies de mesure d'audience.
 * Stocké dans le navigateur (localStorage) ; aucun cookie n'est déposé tant
 * que le visiteur n'a pas cliqué sur « Accepter ».
 */
export type Consent = "granted" | "denied";

const STORAGE_KEY = "goce-cookie-consent";
const CHANGE_EVENT = "goce-consent-change";
const OPEN_EVENT = "goce-consent-open";

export function readConsent(): Consent | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function saveConsent(value: Consent) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Navigation privée stricte : le choix vaut pour la session en cours seulement
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Rouvre le bandeau (lien « Gérer les cookies » du pied de page) */
export function openConsentBanner() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onConsentBannerOpen(callback: () => void) {
  window.addEventListener(OPEN_EVENT, callback);
  return () => window.removeEventListener(OPEN_EVENT, callback);
}

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback); // choix fait dans un autre onglet
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

/**
 * `undefined` côté serveur et pendant l'hydratation (choix encore inconnu),
 * `null` si le visiteur n'a pas encore choisi, sinon son choix.
 */
export function useConsent(): Consent | null | undefined {
  return useSyncExternalStore(subscribe, readConsent, () => undefined);
}
