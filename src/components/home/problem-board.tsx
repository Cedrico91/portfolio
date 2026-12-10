"use client";

import { useEffect, useRef, useState } from "react";
import { EyeOff, MessagesSquare, ShieldX } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Les 3 problèmes (à gauche) sont reliés à 3 repères sur le graphique « Prévu vs réalité » (à droite).
 * Survoler, toucher ou sélectionner un problème met son repère en avant ; sinon, ils défilent tout seuls.
 */

const RED = "#F43F5E";
const BLUE = "#2563EB";

/* Repère du graphique : semaine 0 → 12 en x, avancement 0 → 100 % en y */
const X = (week: number) => 44 + week * (380 / 12);
const Y = (pct: number) => 220 - pct * 1.8;

const pains = [
  {
    icon: EyeOff,
    title: "Aucune visibilité",
    text: "Vous confiez votre projet et plus aucune nouvelle. Impossible de savoir où ça en est.",
    marker: { week: 2, pct: 15, label: "12 jours sans nouvelles" },
  },
  {
    icon: MessagesSquare,
    title: "Échanges chaotiques",
    text: "Les demandes se perdent entre WhatsApp et e-mails, sans aucun suivi centralisé.",
    marker: { week: 6.5, pct: 30, label: "Demande perdue : on refait" },
  },
  {
    icon: ShieldX,
    title: "Aucun cadre",
    text: "Pas de contrat, pas de date de livraison écrite. Et quand il y a un problème, rien n'est écrit.",
    marker: { week: 4, pct: 28, label: "Délai dépassé, rien d'écrit" },
  },
];

/* Avancement réel d'un projet mal encadré (exemple illustratif) */
const real: [number, number][] = [
  [0, 0],
  [1, 15],
  [3, 15],
  [4, 28],
  [5.5, 40],
  [6.5, 30],
  [8, 45],
  [9.5, 50],
  [11, 100],
];
const realPath = real.map(([w, p], i) => `${i ? "L" : "M"}${X(w).toFixed(1)} ${Y(p).toFixed(1)}`).join(" ");
const realArea = `${realPath} L${X(11).toFixed(1)} ${Y(0)} L${X(0)} ${Y(0)} Z`;
const plannedPath = `M${X(0)} ${Y(0)} L${X(4).toFixed(1)} ${Y(100)} L${X(12)} ${Y(100)}`;

export function ProblemBoard() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Défilement automatique des repères tant que le visiteur n'interagit pas
  useEffect(() => {
    if (!inView || paused || reducedMotion) return;
    const id = setInterval(() => setActive((i) => (i + 1) % pains.length), 3500);
    return () => clearInterval(id);
  }, [inView, paused, reducedMotion]);

  const select = (i: number) => {
    setActive(i);
    setPaused(true);
  };

  return (
    <div ref={ref} className="mt-10 flex flex-col items-stretch gap-10 lg:flex-row lg:gap-14">
      <ol className="flex w-full flex-col gap-3 lg:w-[45%]" onMouseLeave={() => setPaused(false)}>
        {pains.map(({ icon: Icon, title, text }, i) => {
          const on = i === active;
          return (
            <li key={title}>
              <button
                type="button"
                onMouseEnter={() => select(i)}
                onFocus={() => select(i)}
                onClick={() => select(i)}
                aria-pressed={on}
                className={cn(
                  "flex w-full items-start gap-5 rounded-2xl border p-5 text-left transition-all duration-300",
                  on ? "border-[#F43F5E]/30 bg-[#F43F5E]/[0.04] shadow-[0_8px_24px_-12px_rgba(244,63,94,0.35)]" : "border-transparent hover:bg-slate-50",
                )}
              >
                <div
                  className={cn(
                    "relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                    on ? "bg-[#F43F5E] text-white" : "bg-slate-50 text-primary",
                  )}
                >
                  <Icon size={22} />
                  <span
                    className={cn(
                      "absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white text-[10px] font-black transition-colors duration-300",
                      on ? "bg-ink text-white" : "bg-[#F43F5E] text-white",
                    )}
                  >
                    {i + 1}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className={cn("text-[17px] font-bold leading-tight transition-colors", on ? "text-[#F43F5E]" : "text-ink")}>{title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-body">{text}</p>
                </div>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="flex w-full lg:w-[55%]">
        <ProgressChart active={active} drawn={inView || reducedMotion} />
      </div>
    </div>
  );
}

function ProgressChart({ active, drawn }: { active: number; drawn: boolean }) {
  const current = pains[active].marker;

  return (
    <div className="flex flex-1 flex-col rounded-2xl border border-line-soft bg-surface p-6 md:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-faint">Avancement du projet</span>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
            <span className="font-heading text-3xl font-black" style={{ color: RED }}>
              +7 semaines
            </span>
            <span className="text-[13px] font-semibold text-body">de retard</span>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-line bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-faint">
          Exemple
        </span>
      </div>

      <div key={active} className="mt-4 inline-flex w-fit animate-fade-in items-center gap-2.5 rounded-full bg-ink py-1.5 pl-1.5 pr-4 text-[12.5px] font-bold text-white">
        <span className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-black" style={{ backgroundColor: RED }}>
          {active + 1}
        </span>
        {current.label}
      </div>

      <div className="relative mt-3 aspect-[440/250] w-full">
        <svg
          viewBox="0 0 440 250"
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full overflow-visible"
          role="img"
          aria-label="Exemple : un site prévu en 4 semaines, livré en 11 semaines, à cause de 12 jours sans nouvelles, d'une demande perdue et d'un délai dépassé sans contrat."
        >
          <defs>
            <linearGradient id="real-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={RED} stopOpacity="0.14" />
              <stop offset="100%" stopColor={RED} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Grille */}
          {[0, 25, 50, 75, 100].map((p) => (
            <g key={p}>
              <line x1="44" y1={Y(p)} x2="424" y2={Y(p)} stroke="#E9EEF5" strokeWidth="1" />
              <text x="38" y={Y(p) + 3} fontSize="10" textAnchor="end" fill="#9CA3AF">
                {p}%
              </text>
            </g>
          ))}
          {[0, 2, 4, 6, 8, 10, 12].map((w) => (
            <text key={w} x={X(w)} y="240" fontSize="10" textAnchor="middle" fill="#9CA3AF">
              S{w}
            </text>
          ))}

          {/* Date de livraison prévue */}
          <line x1={X(4)} y1={Y(100) - 6} x2={X(4)} y2={Y(0)} stroke={BLUE} strokeWidth="1" strokeDasharray="3 4" opacity="0.5" />
          <text x={X(4)} y={Y(100) - 12} fontSize="10" fontWeight="700" textAnchor="middle" fill={BLUE}>
            Livraison prévue
          </text>

          {/* Prévu */}
          <path d={plannedPath} fill="none" stroke={BLUE} strokeWidth="2" strokeDasharray="6 5" strokeLinecap="round" opacity="0.7" />

          {/* Réel */}
          <path d={realArea} fill="url(#real-area)" className={cn("transition-opacity duration-1000", drawn ? "opacity-100" : "opacity-0")} />
          <path
            d={realPath}
            fill="none"
            stroke={RED}
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1"
            style={{ strokeDashoffset: drawn ? 0 : 1, transition: "stroke-dashoffset 1.8s cubic-bezier(0.22, 1, 0.36, 1)" }}
          />
          <circle cx={X(11)} cy={Y(100)} r="4" fill="#fff" stroke={RED} strokeWidth="2" />
          <text x={X(11)} y={Y(100) - 10} fontSize="10" fontWeight="700" textAnchor="middle" fill={RED}>
            Livré S11
          </text>

          {/* Repères des 3 problèmes */}
          {pains.map(({ marker }, i) => {
            const on = i === active;
            return (
              <g key={marker.label} className="transition-opacity duration-300" opacity={on ? 1 : 0.55}>
                {on && <circle cx={X(marker.week)} cy={Y(marker.pct)} r="14" fill={RED} opacity="0.15" className="animate-ping [transform-box:fill-box] [transform-origin:center]" />}
                <circle cx={X(marker.week)} cy={Y(marker.pct)} r="9" fill={on ? RED : "#fff"} stroke={RED} strokeWidth="2" />
                <text x={X(marker.week)} y={Y(marker.pct) + 3.5} fontSize="10" fontWeight="800" textAnchor="middle" fill={on ? "#fff" : RED}>
                  {i + 1}
                </text>
              </g>
            );
          })}

        </svg>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line-soft pt-5 text-[12px] font-bold text-body-alt">
        <span className="flex items-center gap-2">
          <svg width="22" height="6" aria-hidden>
            <line x1="1" y1="3" x2="21" y2="3" stroke={BLUE} strokeWidth="2" strokeDasharray="5 4" strokeLinecap="round" />
          </svg>
          Prévu : 4 semaines
        </span>
        <span className="flex items-center gap-2">
          <span className="h-[3px] w-[22px] rounded-full" style={{ backgroundColor: RED }} />
          Réel : 11 semaines
        </span>
      </div>
      <p className="mt-4 text-[12.5px] leading-relaxed text-faint">
        Un projet sans suivi ni cadre : chaque problème ajoute des semaines. <a href="#solution" className="font-bold text-primary hover:underline">Voir comment je l&apos;évite ↓</a>
      </p>
    </div>
  );
}
