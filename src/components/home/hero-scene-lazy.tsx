"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Three.js ne se charge que côté navigateur, dans un bundle séparé
const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

/**
 * Monte la scène 3D seulement :
 * - sur écran ≥ md (le hero desktop est masqué sur mobile) ;
 * - après l'affichage de la page, quand le navigateur est au repos (n'entre pas en concurrence avec le contenu) ;
 * - si le visiteur n'a pas activé l'économie de données ni une connexion très lente.
 */
export function HeroScene3D() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    if (connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? "")) return;

    const mq = window.matchMedia("(min-width: 768px)");
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const start = () => {
      if (!mq.matches) return;
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(() => setEnabled(true), { timeout: 2500 });
      } else {
        timeoutId = setTimeout(() => setEnabled(true), 1200);
      }
    };

    const onLoad = () => start();
    if (document.readyState === "complete") start();
    else window.addEventListener("load", onLoad, { once: true });

    const onChange = () => (mq.matches ? start() : setEnabled(false));
    mq.addEventListener("change", onChange);

    return () => {
      window.removeEventListener("load", onLoad);
      mq.removeEventListener("change", onChange);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, []);

  return enabled ? (
    <div className="h-full w-full animate-fade-in">
      <HeroScene />
    </div>
  ) : null;
}
