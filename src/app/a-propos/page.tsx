import type { Metadata } from "next";
import Image from "next/image";
import { Eye, FileCheck, HeartHandshake, MessagesSquare, Palette, PhoneCall, Rocket, Sparkles, Zap } from "lucide-react";
import { FinalCta, Stats, Technologies } from "@/components/home/sections";
import { ArrowButton, DotBadge } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { site } from "@/lib/site";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "À propos : développeur web à Cotonou",
  description: `Je suis ${site.fullName}, développeur web freelance à Cotonou. Découvrez ma façon de travailler : transparence, suivi en temps réel et espace client dédié.`,
  path: "/a-propos",
});

const values = [
  { icon: Eye, title: "Transparence", text: "Vous voyez l'avancement de votre projet en temps réel, à chaque étape." },
  { icon: Sparkles, title: "Qualité", text: "Un design soigné, un code propre et un site rapide sur tous les écrans." },
  { icon: Zap, title: "Réactivité", text: "Une réponse personnelle en moins de 24 heures, corrections incluses." },
  { icon: HeartHandshake, title: "Accompagnement", text: "Formation, conseils et maintenance : je reste à vos côtés après la livraison." },
];

const process = [
  { icon: PhoneCall, title: "Premier échange", text: "On discute de votre activité, de vos objectifs et de votre budget. Gratuit et sans engagement." },
  { icon: FileCheck, title: "Devis & contrat", text: "Vous recevez un devis clair, puis vous signez le contrat en ligne depuis votre espace client." },
  { icon: Palette, title: "Maquette", text: "Je conçois le design de votre site. Vous le validez ou demandez des ajustements." },
  { icon: MessagesSquare, title: "Développement", text: "Je développe votre site. Vous suivez la preview en ligne et commentez en direct." },
  { icon: Rocket, title: "Mise en ligne", text: "Lancement, formation à l'administration et suivi après livraison." },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd name="À propos" path="/a-propos" />
      <section className="bg-white py-12 md:py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 md:px-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[40px] border-[10px] border-primary/10">
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(70% 55% at 30% 75%, #7DD3FC 0%, rgba(56,189,248,0.85) 30%, rgba(56,189,248,0) 75%), linear-gradient(140deg, #071330 0%, #0B2A6B 35%, #3B82F6 100%)",
                }}
              />
              <Image src={site.photos.desktop} alt={site.fullName} fill sizes="(max-width: 1024px) 90vw, 460px" className="object-contain object-bottom" />
              <div className="absolute bottom-6 left-6 rounded-2xl border border-white/20 bg-white/15 px-5 py-3 text-white backdrop-blur-md">
                <p className="font-heading text-lg font-black">{site.fullName}</p>
                <p className="text-[11px] font-bold uppercase tracking-widest text-white/80">{site.location}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <DotBadge>À propos</DotBadge>
            <h1 className="mt-6 font-heading text-4xl font-extrabold leading-tight text-ink md:text-5xl">
              Bonjour, je suis <span className="text-primary">{site.firstName}</span>
            </h1>
            <p className="mt-3 text-lg font-semibold text-body-alt">{site.role}</p>
            <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-body">
              {site.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ArrowButton href="/contact" className="mt-8">
              Travaillons ensemble
            </ArrowButton>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line-faint bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <Reveal className="mb-12 text-center">
            <h2 className="font-heading text-[28px] font-bold text-ink md:text-[35px]">
              Mes <span className="text-primary">valeurs</span>
            </h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 100} className="h-full">
                <div className="group h-full rounded-[24px] border border-line bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_45px_-12px_color-mix(in_srgb,var(--color-primary)_18%,transparent)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary transition-transform duration-500 group-hover:rotate-6">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-ink">{title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-body">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[900px] px-6 md:px-12">
          <Reveal className="mb-12 text-center">
            <h2 className="font-heading text-[28px] font-bold text-ink md:text-[35px]">
              Comment je <span className="text-primary">travaille</span>
            </h2>
            <p className="mt-4 text-[17px] text-body">Un processus clair, du premier appel à la mise en ligne.</p>
          </Reveal>
          <ol className="relative space-y-8 before:absolute before:bottom-6 before:left-6 before:top-6 before:w-[2px] before:bg-gradient-to-b before:from-primary before:to-primary/10">
            {process.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="relative">
                <Reveal delay={i * 80} className="flex gap-6">
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-light text-white shadow-[0_10px_25px_color-mix(in_srgb,var(--color-primary)_30%,transparent)]">
                    <Icon size={20} />
                  </div>
                  <div className="flex-1 rounded-[20px] border border-line bg-white p-6">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-primary">Étape {i + 1}</span>
                    <h3 className="mt-1 font-heading text-lg font-bold text-ink">{title}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-body">{text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Technologies />
      <Stats />
      <FinalCta />
    </>
  );
}
