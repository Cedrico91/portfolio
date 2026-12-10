"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, PerformanceMonitor, RoundedBox, Sparkles } from "@react-three/drei";
import type { Group } from "three";

/**
 * Formes 3D flottantes derrière la photo du hero (desktop).
 * Repère : caméra en z = 10, fov 35 → zone visible ≈ x ∈ [-5, 5], y ∈ [-3.1, 3.1].
 * La photo occupe à peu près x ∈ [-2.4, 1.9] ; la tête est vers x ≈ -0.5, y ≈ 1.8.
 */

type Palette = { main: string; deep: string; metal: string; sparkle: string };

/** Couleurs de secours ; les vraies valeurs viennent des variables --scene-* de globals.css */
const DEFAULT_PALETTE: Palette = { main: "#3B82F6", deep: "#1E40AF", metal: "#E0F2FE", sparkle: "#BAE6FD" };

function readPalette(): Palette {
  const css = getComputedStyle(document.documentElement);
  const get = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
  return {
    main: get("--scene-main", DEFAULT_PALETTE.main),
    deep: get("--scene-deep", DEFAULT_PALETTE.deep),
    metal: get("--scene-metal", DEFAULT_PALETTE.metal),
    sparkle: get("--scene-sparkle", DEFAULT_PALETTE.sparkle),
  };
}

/** Position de la souris normalisée sur toute la fenêtre (-1 → 1), partagée par la scène */
function usePointer() {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return pointer;
}

/** Fait pencher légèrement toute la scène vers la souris (parallaxe) */
function Parallax({ pointer, children }: { pointer: React.RefObject<{ x: number; y: number }>; children: React.ReactNode }) {
  const group = useRef<Group>(null);
  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const k = Math.min(1, delta * 3);
    g.rotation.y += (pointer.current.x * 0.12 - g.rotation.y) * k;
    g.rotation.x += (-pointer.current.y * 0.08 - g.rotation.x) * k;
    g.position.x += (pointer.current.x * 0.25 - g.position.x) * k;
    g.position.y += (pointer.current.y * 0.15 - g.position.y) * k;
  });
  return <group ref={group}>{children}</group>;
}

/** Anneau argenté derrière la tête, qui tourne lentement */
function Halo({ animate, palette }: { animate: boolean; palette: Palette }) {
  const ref = useRef<Group>(null);
  useFrame((_, delta) => {
    if (animate && ref.current) ref.current.rotation.z += delta * 0.15;
  });
  return (
    <group ref={ref} position={[-0.5, 1.6, -2.5]} rotation={[0.25, -0.2, 0]}>
      <mesh>
        <torusGeometry args={[1.35, 0.07, 16, 96]} />
        <meshStandardMaterial color={palette.metal} metalness={0.9} roughness={0.15} />
      </mesh>
    </group>
  );
}

function Shapes({ animate, palette }: { animate: boolean; palette: Palette }) {
  const speed = animate ? 1 : 0;
  return (
    <>
      {/* Nœud bleu brillant, au-dessus de l'épaule droite */}
      <Float speed={1.6 * speed} rotationIntensity={1.2 * speed} floatIntensity={1.4 * speed} position={[1.5, 2.1, -0.8]}>
        <mesh scale={0.32}>
          <torusKnotGeometry args={[1, 0.32, 128, 16]} />
          <meshStandardMaterial color={palette.main} metalness={0.35} roughness={0.15} />
        </mesh>
      </Float>

      {/* Icosaèdre blanc nacré, à droite du buste */}
      <Float speed={1.2 * speed} rotationIntensity={1.5 * speed} floatIntensity={1.2 * speed} position={[2.1, -0.4, -0.6]}>
        <mesh scale={0.42}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#ffffff" metalness={0.15} roughness={0.1} />
        </mesh>
      </Float>

      {/* Cube arrondi bleu nuit, à gauche du buste */}
      <Float speed={1.4 * speed} rotationIntensity={1.6 * speed} floatIntensity={1.3 * speed} position={[-2.9, -1.2, -0.4]}>
        <RoundedBox args={[1, 1, 1]} radius={0.22} smoothness={4} scale={0.5} rotation={[0.5, 0.6, 0]}>
          <meshStandardMaterial color={palette.deep} metalness={0.3} roughness={0.15} />
        </RoundedBox>
      </Float>

      {/* Sphère argentée, en haut à gauche de la tête */}
      <Float speed={2 * speed} rotationIntensity={0} floatIntensity={1.8 * speed} position={[-2.1, 2.3, -1.2]}>
        <mesh scale={0.22}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color={palette.metal} metalness={1} roughness={0.12} />
        </mesh>
      </Float>

      {/* Petit anneau blanc, en bas à droite */}
      <Float speed={1.8 * speed} rotationIntensity={2 * speed} floatIntensity={1.5 * speed} position={[1.1, -2.3, 0.2]}>
        <mesh scale={0.26} rotation={[1, 0.3, 0]}>
          <torusGeometry args={[1, 0.38, 16, 48]} />
          <meshStandardMaterial color="#ffffff" roughness={0.12} />
        </mesh>
      </Float>

      {/* Petite sphère bleue, côté gauche */}
      <Float speed={2.2 * speed} rotationIntensity={0} floatIntensity={2 * speed} position={[-1.3, -2.5, 0.6]}>
        <mesh scale={0.14}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color={palette.main} roughness={0.12} />
        </mesh>
      </Float>
    </>
  );
}

export default function HeroScene() {
  const wrapper = useRef<HTMLDivElement>(null);
  const pointer = usePointer();
  // Ce composant ne s'exécute que dans le navigateur (chargé avec ssr: false)
  const [palette] = useState(readPalette);
  const [visible, setVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  // Résolution adaptative : baisse automatiquement si l'ordinateur n'arrive pas à suivre
  const [dpr, setDpr] = useState(1.5);

  // Respecte « réduire les animations » du système
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Met la scène en pause quand le hero sort de l'écran
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const animate = !reducedMotion;

  return (
    <div ref={wrapper} className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 35 }}
        dpr={dpr}
        gl={{ antialias: dpr > 1, alpha: true, powerPreference: "high-performance" }}
        frameloop={!visible ? "never" : animate ? "always" : "demand"}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} flipflops={3} onFallback={() => setDpr(1)} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[-4, 5, 6]} intensity={1.6} />
        <pointLight position={[3, -2, 4]} intensity={30} color={palette.metal} />

        {/* Reflets générés localement (aucun fichier HDR téléchargé) */}
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 5, -6]} scale={[10, 4, 1]} />
          <Lightformer form="rect" intensity={2.5} color={palette.main} position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 6, 1]} />
          <Lightformer form="rect" intensity={2} color={palette.metal} position={[6, -2, 2]} rotation-y={-Math.PI / 2} scale={[6, 4, 1]} />
          <Lightformer form="ring" intensity={2} color="#ffffff" position={[0, 0, 8]} scale={3} />
        </Environment>

        <Parallax pointer={pointer}>
          <Halo animate={animate} palette={palette} />
          <Shapes animate={animate} palette={palette} />
          {animate && <Sparkles count={24} scale={[10, 6, 3]} size={2.5} speed={0.3} opacity={0.7} color={palette.sparkle} />}
        </Parallax>
      </Canvas>
    </div>
  );
}
