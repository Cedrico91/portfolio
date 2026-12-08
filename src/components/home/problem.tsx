import { EyeOff, MessagesSquare, ShieldX } from "lucide-react";
import { Reveal } from "@/components/ui/motion";

const pains = [
  {
    icon: EyeOff,
    title: "Aucune visibilité",
    text: "Vous confiez votre projet et plus aucune nouvelle. Impossible de savoir où ça en est.",
  },
  {
    icon: MessagesSquare,
    title: "Échanges chaotiques",
    text: "Les demandes se perdent entre WhatsApp et e-mails, sans aucun suivi centralisé.",
  },
  {
    icon: ShieldX,
    title: "Aucun cadre",
    text: "Pas de contrat, pas de deadline. Et quand il y a un problème, rien n'est écrit.",
  },
];

export function Problem() {
  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <Reveal>
          <div className="rounded-[20px] border border-line bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] md:p-[60px]">
            <div className="flex flex-col items-stretch gap-14 lg:flex-row">
              <div className="flex w-full flex-col justify-center lg:w-[55%]">
                <span className="inline-block w-fit rounded-full bg-ink px-4 py-1.5 text-[13px] font-semibold text-white">Le problème</span>
                <h2 className="mt-5 font-heading text-[25px] font-bold leading-[1.2] text-ink md:text-[30px] lg:text-[35px]">
                  Travailler avec un freelance, c&apos;est souvent un cauchemar.
                </h2>
                <div className="mt-10 flex flex-col gap-10">
                  {pains.map(({ icon: Icon, title, text }) => (
                    <div key={title} className="group flex items-center gap-6">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-50 text-primary transition-colors group-hover:bg-primary/10">
                        <Icon size={22} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-[17px] font-bold leading-tight text-ink transition-colors group-hover:text-primary">{title}</h3>
                        <p className="mt-1 text-[14px] leading-relaxed text-body transition-all md:line-clamp-1 md:group-hover:line-clamp-none">
                          {text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex w-full flex-col lg:w-[45%]">
                <RevenueCrashCard />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* Faux tableau de bord : le chiffre d'affaires qui s'effondre */
const segments = [
  { d: "M56 200 L110 150 L168 55", color: "#10B981", marker: "green", label: "Croissance" },
  { d: "M168 55 L228 160", color: "#F59E0B", marker: "orange", label: "Chute" },
  { d: "M228 160 L282 118", color: "#3B82F6", marker: "blue", label: "Rebond" },
  { d: "M282 118 L346 188 L414 212", color: "#F43F5E", marker: "red", label: "Effondrement" },
];

const points: [number, number][] = [
  [56, 200],
  [110, 150],
  [168, 55],
  [228, 160],
  [282, 118],
  [346, 188],
  [414, 212],
];

function RevenueCrashCard() {
  return (
    <div className="flex flex-1 flex-col rounded-2xl border border-line-soft bg-surface p-7">
      <div className="mb-6">
        <span className="text-[10px] font-bold uppercase tracking-widest text-faint">Chiffre d&apos;affaires</span>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-heading text-3xl font-black text-[#F43F5E]">17k FCFA</span>
          <span className="rounded bg-[#F43F5E]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#F43F5E]">-95%</span>
        </div>
      </div>

      <div className="relative mt-2 aspect-[440/250] w-full">
        <svg viewBox="0 0 440 250" preserveAspectRatio="xMidYMid meet" className="h-full w-full" role="img" aria-label="Courbe d'un chiffre d'affaires qui s'effondre au fil de l'année">
          <defs>
            <linearGradient id="crash-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#F43F5E" stopOpacity="0" />
            </linearGradient>
            {segments.map((s) => (
              <marker key={s.marker} id={`crash-ah-${s.marker}`} markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill={s.color} />
              </marker>
            ))}
          </defs>

          {["400k", "300k", "200k", "100k", "0"].map((label, i) => {
            const y = 20 + i * 50;
            return (
              <g key={label}>
                <line x1="46" y1={y} x2="424" y2={y} stroke="#EEF0F3" strokeWidth="1" />
                <text x="40" y={y + 3} fontSize="10" textAnchor="end" fill="#9CA3AF">
                  {label}
                </text>
              </g>
            );
          })}
          {["Jan", "Mar", "Mai", "Juil", "Sep", "Nov"].map((m, i) => (
            <text key={m} x={60 + i * 70} y="240" fontSize="10" textAnchor="middle" fill="#9CA3AF">
              {m}
            </text>
          ))}

          <path d={`M56 220 L${points.map((p) => p.join(" ")).join(" L")} L414 220 Z`} fill="url(#crash-area)" />

          {segments.map((s) => (
            <path
              key={s.label}
              d={s.d}
              fill="none"
              stroke={s.color}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              markerEnd={`url(#crash-ah-${s.marker})`}
            />
          ))}
          {points.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#fff" stroke="#1A1A2E" strokeWidth="1.5" />
          ))}
        </svg>
      </div>

      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t border-line-soft pt-6">
        {segments.map((s) => (
          <div key={s.label} className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
            <span className="text-[11px] font-bold text-body-alt">{s.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-6 text-center text-[12px] italic text-faint">Ce qui arrive quand votre site est entre de mauvaises mains.</p>
    </div>
  );
}
