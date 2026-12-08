"use client";

import { useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import {
  AppWindow,
  ArrowLeft,
  ArrowRight,
  Check,
  CircleQuestionMark,
  GraduationCap,
  Mail,
  RefreshCw,
  Rocket,
  ShoppingBag,
  Store,
  type LucideIcon,
} from "lucide-react";
import { WhatsappIcon } from "@/components/ui/social-icons";
import { site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string; hint?: string; icon?: LucideIcon };

const projectTypes: Option[] = [
  { value: "site-vitrine", label: "Site vitrine", hint: "Présentez votre activité élégamment.", icon: Store },
  { value: "e-commerce", label: "Boutique en ligne", hint: "Vendez vos produits 24h/24.", icon: ShoppingBag },
  { value: "landing-page", label: "Landing page", hint: "Maximisez vos conversions.", icon: Rocket },
  { value: "application-web", label: "Application web", hint: "Une solution métier sur mesure.", icon: AppWindow },
  { value: "lms", label: "Plateforme (LMS)", hint: "Vendez vos formations.", icon: GraduationCap },
  { value: "refonte", label: "Refonte de site", hint: "Modernisez votre image.", icon: RefreshCw },
  { value: "autre", label: "Autre / Inconnu", hint: "On en discute ensemble !", icon: CircleQuestionMark },
];

const goals: Option[] = [
  { value: "credibilite", label: "Gagner en crédibilité" },
  { value: "vendre", label: "Vendre en ligne" },
  { value: "contacts", label: "Générer des contacts / clients" },
  { value: "automatiser", label: "Automatiser mon activité" },
  { value: "formations", label: "Vendre des formations" },
  { value: "autre", label: "Autre objectif" },
];

const deadlines: Option[] = [
  { value: "urgent", label: "Urgent", hint: "Moins de 2 semaines" },
  { value: "1-mois", label: "Sous 1 mois", hint: "Lancement rapide" },
  { value: "1-3-mois", label: "1 à 3 mois", hint: "Le temps de bien faire" },
  { value: "flexible", label: "Pas pressé", hint: "Je suis flexible" },
];

const budgets: Option[] = [
  { value: "<150k", label: "Moins de 150 000 FCFA" },
  { value: "150-300k", label: "150 000 – 300 000 FCFA" },
  { value: "300-600k", label: "300 000 – 600 000 FCFA" },
  { value: "600k-1.5M", label: "600 000 – 1 500 000 FCFA" },
  { value: ">1.5M", label: "Plus de 1 500 000 FCFA" },
  { value: "inconnu", label: "Je ne sais pas encore" },
];

const states: Option[] = [
  { value: "zero", label: "Je pars de zéro", hint: "Aucun site ni maquette" },
  { value: "site-existant", label: "J'ai déjà un site", hint: "À refaire ou améliorer" },
  { value: "maquette", label: "J'ai une maquette", hint: "Figma, croquis, exemples…" },
  { value: "cahier", label: "J'ai un cahier des charges", hint: "Besoins déjà rédigés" },
];

const steps = ["Type", "Objectif", "Délai", "Budget", "État", "Projet", "Contact", "Fin"] as const;

type FormState = {
  type: string;
  goals: string[];
  deadline: string;
  budget: string;
  state: string;
  description: string;
  link: string;
  name: string;
  email: string;
  phone: string;
  company: string;
};

const labelOf = (options: Option[], value: string) => options.find((o) => o.value === value)?.label ?? "—";

export function ContactWizard() {
  const params = useSearchParams();
  const initialType = projectTypes.some((t) => t.value === params.get("type")) ? (params.get("type") as string) : "";

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState<FormState>({
    type: initialType,
    goals: [],
    deadline: "",
    budget: "",
    state: "",
    description: "",
    link: "",
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((f) => ({ ...f, [key]: value }));

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
  const canContinue = [
    !!form.type,
    form.goals.length > 0,
    !!form.deadline,
    !!form.budget,
    !!form.state,
    form.description.trim().length >= 10,
    form.name.trim().length >= 2 && emailValid && form.phone.trim().length >= 8,
    true,
  ][step];

  const go = (delta: 1 | -1) => {
    setDirection(delta);
    setStep((s) => Math.min(Math.max(s + delta, 0), steps.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const summary = [
    `Bonjour ${site.firstName}, voici ma demande de projet :`,
    "",
    `• Type : ${labelOf(projectTypes, form.type)}`,
    `• Objectifs : ${form.goals.map((g) => labelOf(goals, g)).join(", ")}`,
    `• Délai : ${labelOf(deadlines, form.deadline)}`,
    `• Budget : ${labelOf(budgets, form.budget)}`,
    `• État actuel : ${labelOf(states, form.state)}`,
    "",
    `Projet : ${form.description.trim()}`,
    form.link ? `Lien : ${form.link}` : "",
    "",
    `Nom : ${form.name}${form.company ? ` (${form.company})` : ""}`,
    `E-mail : ${form.email}`,
    `Téléphone / WhatsApp : ${form.phone}`,
  ]
    .filter((line, i, arr) => !(line === "" && arr[i - 1] === ""))
    .join("\n");

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Nouveau projet — ${labelOf(projectTypes, form.type)}`)}&body=${encodeURIComponent(summary)}`;

  if (sent) {
    return (
      <div className="mx-auto max-w-xl animate-fade-in rounded-[2.5rem] border border-line bg-white p-10 text-center shadow-[0_20px_60px_rgba(0,0,0,0.06)] md:p-14">
        <div className="mx-auto flex h-20 w-20 animate-pop items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_15px_35px_rgba(16,185,129,0.35)]">
          <Check size={36} strokeWidth={3} />
        </div>
        <h2 className="mt-8 font-heading text-3xl font-extrabold text-ink">Merci {form.name.split(" ")[0]} !</h2>
        <p className="mt-4 text-body">
          Votre demande est prête. Si la fenêtre ne s&apos;est pas ouverte, utilisez l&apos;un des boutons ci-dessous. Je vous réponds
          personnellement en moins de 24 heures.
        </p>
        <SendButtons mailto={mailto} summary={summary} onSend={() => undefined} />
      </div>
    );
  }

  const question = (
    [
      ["Quel type de solution recherchez-vous ?", "Sélectionnez le type de projet qui correspond le mieux à votre besoin actuel."],
      ["Quels sont vos objectifs ?", "Plusieurs réponses possibles."],
      ["Quand souhaitez-vous être en ligne ?", "Cela m'aide à planifier votre projet."],
      ["Quel budget envisagez-vous ?", "Une fourchette suffit, elle me permet de vous proposer la solution la plus adaptée."],
      ["Où en est votre projet aujourd'hui ?", "Dites-moi d'où l'on part."],
      ["Parlez-moi de votre projet", "Votre activité, vos idées, des sites que vous aimez… tout est utile."],
      ["Comment vous recontacter ?", "Je vous réponds personnellement en moins de 24 heures."],
      ["Tout est prêt !", "Vérifiez votre demande puis envoyez-la par WhatsApp ou par e-mail."],
    ] as const
  )[step];

  return (
    <div className="mx-auto max-w-4xl">
      {/* Indicateur d'étapes */}
      <ol className="mb-14 flex items-center">
        {steps.map((label, i) => {
          const done = i < step;
          const current = i === step;
          return (
            <li key={label} className={cn("flex items-center", i < steps.length - 1 && "flex-1")}>
              <div className="relative flex flex-col items-center">
                <div
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all duration-300",
                    done && "border-primary bg-primary text-white",
                    current && "border-primary bg-white text-primary shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-primary)_12%,transparent)]",
                    !done && !current && "border-line bg-white text-faint",
                  )}
                >
                  {done ? <Check size={14} strokeWidth={3} /> : <span className="text-xs font-bold">{i + 1}</span>}
                </div>
                <span
                  className={cn(
                    "absolute top-11 hidden whitespace-nowrap text-[10px] font-bold uppercase tracking-wider transition-colors duration-300 md:block",
                    current || done ? "text-primary" : "text-faint",
                  )}
                >
                  {label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className="mx-1 h-[2px] flex-1 overflow-hidden rounded-full bg-line md:mx-2">
                  <div className={cn("h-full origin-left bg-primary transition-transform duration-500", done ? "scale-x-100" : "scale-x-0")} />
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <div key={step} className={direction === 1 ? "animate-slide-in-right" : "animate-slide-in-left"}>
        <div className="mb-10 space-y-3 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Étape {step + 1} : {steps[step]}
          </span>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-ink md:text-4xl">{question[0]}</h2>
          <p className="mx-auto max-w-md text-base text-body">{question[1]}</p>
        </div>

        {step === 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projectTypes.map((o) => (
              <ChoiceCard key={o.value} option={o} active={form.type === o.value} onClick={() => set("type", o.value)} />
            ))}
          </div>
        )}
        {step === 1 && (
          <div className="mx-auto grid max-w-2xl gap-3 sm:grid-cols-2">
            {goals.map((o) => {
              const active = form.goals.includes(o.value);
              return (
                <ChoicePill
                  key={o.value}
                  option={o}
                  active={active}
                  multi
                  onClick={() => set("goals", active ? form.goals.filter((g) => g !== o.value) : [...form.goals, o.value])}
                />
              );
            })}
          </div>
        )}
        {step === 2 && <PillGrid options={deadlines} value={form.deadline} onChange={(v) => set("deadline", v)} />}
        {step === 3 && <PillGrid options={budgets} value={form.budget} onChange={(v) => set("budget", v)} />}
        {step === 4 && <PillGrid options={states} value={form.state} onChange={(v) => set("state", v)} />}
        {step === 5 && (
          <div className="mx-auto max-w-2xl space-y-5">
            <Field label="Description du projet" required>
              <textarea
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
                rows={6}
                placeholder="Ex. : Je tiens un restaurant à Cotonou et je souhaite un site avec le menu, des photos et la réservation par WhatsApp…"
                className={inputClass}
              />
            </Field>
            <Field label="Site actuel ou site qui vous inspire (facultatif)">
              <input value={form.link} onChange={(e) => set("link", e.target.value)} placeholder="https://" className={inputClass} />
            </Field>
          </div>
        )}
        {step === 6 && (
          <div className="mx-auto grid max-w-2xl gap-5 sm:grid-cols-2">
            <Field label="Nom complet" required>
              <input value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" className={inputClass} />
            </Field>
            <Field label="Entreprise (facultatif)">
              <input value={form.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" className={inputClass} />
            </Field>
            <Field label="E-mail" required error={form.email && !emailValid ? "Adresse e-mail invalide" : undefined}>
              <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" className={inputClass} />
            </Field>
            <Field label="Téléphone / WhatsApp" required>
              <input type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" placeholder="+229 …" className={inputClass} />
            </Field>
          </div>
        )}
        {step === 7 && (
          <div className="mx-auto max-w-2xl">
            <dl className="divide-y divide-line-faint rounded-[24px] border border-line bg-white px-6 shadow-sm">
              {[
                ["Type", labelOf(projectTypes, form.type), 0],
                ["Objectifs", form.goals.map((g) => labelOf(goals, g)).join(", "), 1],
                ["Délai", labelOf(deadlines, form.deadline), 2],
                ["Budget", labelOf(budgets, form.budget), 3],
                ["État", labelOf(states, form.state), 4],
                ["Projet", form.description, 5],
                ["Contact", `${form.name} · ${form.email} · ${form.phone}`, 6],
              ].map(([label, value, target]) => (
                <div key={label as string} className="flex items-start gap-4 py-4">
                  <dt className="w-24 shrink-0 text-xs font-bold uppercase tracking-wider text-faint">{label}</dt>
                  <dd className="flex-1 whitespace-pre-line text-sm font-medium text-ink">{value}</dd>
                  <button
                    type="button"
                    onClick={() => {
                      setDirection(-1);
                      setStep(target as number);
                    }}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    Modifier
                  </button>
                </div>
              ))}
            </dl>
            <SendButtons mailto={mailto} summary={summary} onSend={() => setSent(true)} />
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="mt-12 flex items-center justify-center gap-4">
        {step > 0 && (
          <button
            type="button"
            onClick={() => go(-1)}
            className="flex items-center gap-2 rounded-full px-6 py-4 text-[13px] font-bold uppercase tracking-[0.15em] text-body transition-colors hover:text-ink"
          >
            <ArrowLeft size={16} /> Retour
          </button>
        )}
        {step < steps.length - 1 && (
          <button
            type="button"
            onClick={() => go(1)}
            disabled={!canContinue}
            className="flex items-center gap-4 rounded-full bg-primary px-12 py-4 text-[13px] font-black uppercase tracking-[0.2em] text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            Continuer <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}

const inputClass =
  "w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-[15px] text-ink outline-none transition placeholder:text-faint focus:border-primary focus:ring-4 focus:ring-primary/10";

function Field({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-ink">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-xs font-medium text-red-500">{error}</span>}
    </label>
  );
}

function ChoiceCard({ option, active, onClick }: { option: Option; active: boolean; onClick: () => void }) {
  const Icon = option.icon ?? CircleQuestionMark;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "group relative flex flex-col gap-3 rounded-2xl border-2 p-5 text-left transition-all duration-300",
        active ? "border-primary bg-primary/5 shadow-[0_10px_30px_color-mix(in_srgb,var(--color-primary)_12%,transparent)]" : "border-line bg-white hover:border-primary/50 hover:bg-primary/[0.02]",
      )}
    >
      {active && (
        <span className="absolute right-4 top-4 flex h-6 w-6 animate-pop items-center justify-center rounded-full bg-primary text-white">
          <Check size={13} strokeWidth={3} />
        </span>
      )}
      <div
        className={cn(
          "flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300",
          active ? "bg-primary text-white" : "bg-slate-100 text-body group-hover:bg-primary/10 group-hover:text-primary",
        )}
      >
        <Icon size={22} />
      </div>
      <h3 className={cn("font-heading text-base font-bold transition-colors", active ? "text-primary" : "text-ink")}>{option.label}</h3>
      <p className="text-sm leading-relaxed text-body">{option.hint}</p>
    </button>
  );
}

function ChoicePill({ option, active, multi, onClick }: { option: Option; active: boolean; multi?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex items-center gap-4 rounded-2xl border-2 px-5 py-4 text-left transition-all duration-300",
        active ? "border-primary bg-primary/5" : "border-line bg-white hover:border-primary/50",
      )}
    >
      <span
        className={cn(
          "flex h-5 w-5 shrink-0 items-center justify-center border-2 transition-all",
          multi ? "rounded-md" : "rounded-full",
          active ? "border-primary bg-primary text-white" : "border-line",
        )}
      >
        {active && <Check size={12} strokeWidth={3} />}
      </span>
      <span>
        <span className={cn("block text-[15px] font-bold", active ? "text-primary" : "text-ink")}>{option.label}</span>
        {option.hint && <span className="block text-sm text-body">{option.hint}</span>}
      </span>
    </button>
  );
}

function PillGrid({ options, value, onChange }: { options: Option[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="mx-auto grid max-w-2xl gap-3 sm:grid-cols-2">
      {options.map((o) => (
        <ChoicePill key={o.value} option={o} active={value === o.value} onClick={() => onChange(o.value)} />
      ))}
    </div>
  );
}

function SendButtons({ mailto, summary, onSend }: { mailto: string; summary: string; onSend: () => void }) {
  return (
    <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
      <a
        href={whatsappLink(summary)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onSend}
        className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 font-bold text-white shadow-lg shadow-[#25D366]/25 transition-transform hover:scale-[1.03]"
      >
        <WhatsappIcon size={20} /> Envoyer sur WhatsApp
      </a>
      <a
        href={mailto}
        onClick={onSend}
        className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-primary px-8 font-bold text-primary transition-colors hover:bg-primary hover:text-white"
      >
        <Mail size={18} /> Envoyer par e-mail
      </a>
    </div>
  );
}
