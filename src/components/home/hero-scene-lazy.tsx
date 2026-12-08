"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Three.js ne se charge que côté navigateur, dans un bundle séparé
const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

/** Monte la scène 3D uniquement sur écran ≥ md (le hero desktop est masqué sur mobile) */
export function HeroScene3D() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return enabled ? <HeroScene /> : null;
}
