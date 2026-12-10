import type { ReactNode } from "react";
import { FilePenLine, Globe, LayoutDashboard, MessageCircle, Monitor, MonitorSmartphone, Smartphone, Tablet } from "lucide-react";
import { DotBadge } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { brandName, site } from "@/lib/site";
import { ContractStepper } from "./contract-stepper";

export function Solution() {
  return (
    <section id="solution" className="scroll-mt-24 overflow-hidden bg-white py-14">
      <Reveal className="mb-20 px-6 text-center">
        <DotBadge className="mb-6">La solution</DotBadge>
        <h2 className="font-heading text-[32px] font-extrabold leading-tight text-ink-deep md:text-[42px] lg:text-[48px]">
          Découvrez votre <span className="text-primary">espace client dédié</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-body-alt">
          Un portail d&apos;exception pensé pour votre sérénité : transparent, fluide et sans compromis.
        </p>
      </Reveal>

      <div className="mx-auto max-w-[1100px] px-6">
        <div className="grid w-full auto-rows-[27rem] grid-cols-1 gap-10 md:auto-rows-[460px] md:grid-cols-2">
          <BentoCard
            icon={<LayoutDashboard size={20} />}
            title="Espace client dédié"
            text="Suivez votre projet en temps réel depuis votre espace d'accompagnement privilégié."
          >
            <ActivityFeed />
          </BentoCard>
          <BentoCard
            icon={<MonitorSmartphone size={20} />}
            title="Preview en temps réel"
            text="Visualisez l'évolution de votre plateforme à chaque étape stratégique."
          >
            <PreviewHub />
          </BentoCard>
          <BentoCard
            icon={<FilePenLine size={20} />}
            title="Contrat en ligne"
            text="Signature électronique sécurisée pour lancer votre projet sans délai."
          >
            <div className="absolute inset-x-0 top-[42%] flex -translate-y-1/2 items-center justify-center px-12">
              <ContractStepper />
            </div>
          </BentoCard>
          <BentoCard
            icon={<MessageCircle size={20} />}
            title="Feedback instantané"
            text="Un canal de communication direct pour des ajustements précis et une réactivité maximale."
          >
            <ChatPreview />
          </BentoCard>
        </div>
      </div>
    </section>
  );
}

function BentoCard({ icon, title, text, children }: { icon: ReactNode; title: string; text: string; children: ReactNode }) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-[3rem] border border-[#E8EDF4]/60 bg-white/[0.01] shadow-[0_4px_20px_-1px_rgba(0,0,0,0.02),0_15px_45px_-5px_rgba(0,0,0,0.05)] backdrop-blur-[2px] transition-all duration-700 hover:shadow-[0_4px_20px_-1px_rgba(0,0,0,0.03),0_25px_60px_-10px_rgba(0,0,0,0.08)]">
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
      <div className="relative min-h-[240px] flex-1 overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-[1.05]">{children}</div>
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/40 to-transparent" />
      </div>
      <div className="relative z-10 px-10 pb-12 pt-0">
        <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/5 bg-primary-soft text-primary shadow-sm transition-transform duration-500 group-hover:rotate-6">
          {icon}
        </div>
        <h3 className="font-heading text-[22px] font-bold tracking-tight text-ink-deep">{title}</h3>
        <p className="mt-3 text-[14.5px] leading-relaxed text-body-alt">{text}</p>
      </div>
    </div>
  );
}

/* ---------- 1. Fil d'activité qui défile en boucle ---------- */
const activity = [
  { text: "Progression mise à jour : 65%", time: "2 min", dot: "bg-emerald-500" },
  { text: "Étape Design validée", time: "15 min", dot: "bg-blue-400" },
  { text: "Maquette V2 ajoutée", time: "1h", dot: "bg-primary" },
  { text: `Nouveau commentaire de ${site.firstName}`, time: "2h", dot: "bg-violet-400" },
  { text: "Preview en ligne mise à jour", time: "3h", dot: "bg-emerald-500" },
  { text: "Nouvelle tâche créée", time: "5h", dot: "bg-yellow-400" },
  { text: "Contrat signé par le client", time: "Hier", dot: "bg-emerald-500" },
  { text: "Progression mise à jour : 40%", time: "Hier", dot: "bg-primary" },
  { text: "Palette de couleurs validée", time: "2j", dot: "bg-pink-400" },
  { text: "Brief initial complété", time: "3j", dot: "bg-blue-400" },
];

function ActivityFeed() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-b from-gray-50/50 to-transparent px-8 pt-8">
      <div className="flex animate-scroll-up flex-col gap-3 group-hover:[animation-play-state:paused]">
        {[...activity, ...activity].map((item, i) => (
          <div
            key={i}
            aria-hidden={i >= activity.length}
            className="flex items-center gap-4 rounded-2xl border border-white bg-white/60 px-5 py-3.5 shadow-[0_2px_15px_rgba(0,0,0,0.03)] backdrop-blur-sm transition-all hover:bg-white hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)]"
          >
            <div className={`h-2.5 w-2.5 shrink-0 rounded-full shadow-inner ${item.dot}`} />
            <span className="flex-1 truncate text-[13.5px] font-medium text-[#374151]">{item.text}</span>
            <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] tabular-nums">{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- 2. Hub central relié aux écrans ---------- */
const satellites = [
  { x: 18, y: 18, icon: Monitor },
  { x: 82, y: 18, icon: Smartphone },
  { x: 18, y: 66, icon: Tablet },
  { x: 82, y: 66, icon: Globe },
];

function PreviewHub() {
  const hub = { x: 50, y: 40 };
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-gray-50/10 via-white/0 to-transparent">
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {satellites.map((s) => (
          <g key={`${s.x}-${s.y}`}>
            <line x1={hub.x} y1={hub.y} x2={s.x} y2={s.y} stroke="#E5E7EB" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <line
              x1={hub.x}
              y1={hub.y}
              x2={s.x}
              y2={s.y}
              pathLength={100}
              className="draw-line stroke-primary"
              strokeWidth="0.35"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>

      <div className="absolute z-20 -translate-x-1/2 -translate-y-1/2" style={{ left: `${hub.x}%`, top: `${hub.y}%` }}>
        <div className="relative">
          <div className="absolute inset-0 animate-ping rounded-3xl bg-primary/15 opacity-40" />
          <div className="relative flex h-20 w-20 animate-hub-pulse items-center justify-center rounded-3xl bg-gradient-to-br from-primary to-primary-light text-white shadow-[0_20px_40px_-8px_color-mix(in_srgb,var(--color-primary)_35%,transparent)]">
            <MonitorSmartphone size={32} />
          </div>
        </div>
      </div>

      {satellites.map(({ x, y, icon: Icon }) => (
        <div key={`${x}-${y}`} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/80 bg-white/60 text-body-alt shadow-[0_4px_15px_rgba(0,0,0,0.05)] backdrop-blur-md transition-all duration-700 hover:scale-110 hover:bg-white hover:text-primary">
            <Icon size={20} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- 4. Conversation client ↔ freelance ---------- */
const messages = [
  { from: "client", text: "Peux-tu changer la couleur du bouton ?" },
  { from: "me", text: "C'est fait ! ✅" },
  { from: "client", text: "Le logo est trop petit sur mobile" },
  { from: "me", text: "Corrigé, regarde la preview 👀" },
  { from: "client", text: "Ajoute une section témoignages" },
  { from: "me", text: "Ajoutée ! Validée ? ✅" },
];

function ChatPreview() {
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-gradient-to-b from-gray-50/40 to-white/0">
      <div className="flex items-center gap-4 border-b border-gray-100/50 bg-white/60 px-8 py-5 backdrop-blur-md">
        <div className="relative">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-light text-[15px] font-bold text-white shadow-[0_8px_20px_color-mix(in_srgb,var(--color-primary)_20%,transparent)]">
            {site.firstName.charAt(0)}
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-[3px] border-white bg-emerald-500 shadow-sm" />
        </div>
        <div>
          <p className="text-[14.5px] font-bold tracking-tight text-ink-deep">
            {site.firstName} · {brandName}
          </p>
          <span className="mt-0.5 text-[11px] font-semibold uppercase tracking-widest text-emerald-500">En ligne</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col overflow-hidden px-8 pt-6">
        <div className="flex animate-chat-sequence flex-col gap-4">
          {messages.map((m, i) =>
            m.from === "client" ? (
              <div
                key={i}
                className="max-w-[85%] self-start rounded-[1.5rem] rounded-tl-none border border-slate-100 bg-white/80 px-5 py-3 text-[13.5px] font-medium text-[#334155] shadow-sm backdrop-blur-sm"
              >
                {m.text}
              </div>
            ) : (
              <div
                key={i}
                className="max-w-[85%] self-end rounded-[1.5rem] rounded-tr-none bg-primary px-5 py-3 text-[13.5px] font-medium text-white shadow-[0_4px_15px_color-mix(in_srgb,var(--color-primary)_15%,transparent)]"
              >
                {m.text}
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
