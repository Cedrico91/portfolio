import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { HeroScene3D } from "@/components/home/hero-scene-lazy";
import { TechLogo } from "@/components/ui/primitives";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "@/components/ui/social-icons";
import { techIconUrl, testimonials } from "@/lib/data";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Même règle de taille pour les photos mobile et desktop : le navigateur choisit
 * le même fichier pour les deux et ne télécharge la photo qu'une seule fois.
 */
const HERO_PHOTO_SIZES = "(max-width: 767px) 80vw, (max-width: 1240px) 78vw, 960px";

export function Hero() {
  return (
    <>
      <HeroMobile />
      <HeroDesktop />
    </>
  );
}

/* ==================================================================
   DESKTOP — fond dégradé à gauche, carte blanche à droite, photo au centre
   ================================================================== */
function HeroDesktop() {
  const socials = [
    { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon, highlight: false },
    { href: site.socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon, highlight: true },
    { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon, highlight: false },
  ].filter((s) => s.href);

  return (
    <section className="mx-auto hidden w-full px-4 py-8 md:block md:px-6">
      <div className="relative mx-auto h-auto min-h-[600px] w-full max-w-[1240px] overflow-hidden rounded-[40px] border-[10px] border-primary/10 bg-white md:h-[680px] lg:h-[780px]">
        {/* Dégradé de fond bleu nuit → bleu vif, défini par --hero-gradient dans globals.css */}
        <div aria-hidden className="absolute inset-0 z-0" style={{ background: "var(--hero-gradient)" }} />
        {/* Carte blanche à droite */}
        <div aria-hidden className="absolute bottom-[2.7%] right-[2.3%] top-[2.6%] z-0 w-[48%] rounded-[28px] bg-white" />
        {/* Halo bleu flou */}
        <div aria-hidden className="absolute -left-20 top-1/2 z-0 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-primary/20 blur-[120px]" />
        {/* Formes 3D flottantes, derrière la photo */}
        <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
          <HeroScene3D />
        </div>

        {/* Photo détourée */}
        <div className="absolute bottom-0 left-[8%] z-[1] h-[90%] w-[78%]">
          <Image
            src={site.photos.desktop}
            alt={`${site.fullName}, ${site.role.toLowerCase()}`}
            fill
            preload
            sizes={HERO_PHOTO_SIZES}
            className="object-contain object-bottom"
          />
        </div>

        <div className="relative z-10 flex h-full flex-col md:flex-row">
          {/* Colonne gauche */}
          <div className="flex flex-col justify-between p-8 md:w-[55%] md:p-10 lg:p-16">
            <div className="relative z-20 mt-12 md:mt-20">
              <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[2px] text-white backdrop-blur-md">
                {site.fullName}
              </span>
              <h1 className="mt-8 font-heading text-4xl font-extrabold leading-[1.1] text-white drop-shadow-sm md:text-5xl lg:text-[4.125rem]">
                Créateur
                <br />
                De Sites
                <br />
                Internet
              </h1>
              <Link
                href="/contact"
                className="group mt-10 inline-flex items-center gap-3 rounded-full bg-white px-10 py-5 font-bold text-ink shadow-lg transition-colors hover:bg-primary hover:text-white"
              >
                Discutons de votre projet
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="relative z-20 mt-12 flex gap-4">
              <GlassStat label="Projets" value={`${site.stats.projects}+`} dot="bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]" />
              <GlassStat label="Expérience" value={`${site.stats.years}+ ans`} dot="bg-primary shadow-[0_0_8px_color-mix(in_srgb,var(--color-primary)_60%,transparent)]" />
            </div>
          </div>

          {/* Colonne droite, posée sur la carte blanche */}
          <div className="relative hidden flex-1 md:block">
            <div className="absolute right-6 top-[120px] z-20 max-w-[260px] lg:right-[60px] lg:top-[170px] lg:max-w-[300px]">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-primary">
                <span className="text-[10px]">●</span> Mission :
              </div>
              <h2 className="mt-4 font-heading text-xl font-bold leading-snug text-ink lg:text-[1.5rem]">
                Transformer vos idées
                <br />
                en solutions digitales
                <br />(<span className="text-primary">sites, </span>
                <span className="text-primary">applications</span>)
                <br />
                qui convertissent
              </h2>
              <p className="mt-3 text-sm text-gray-500">
                Clarté. Design.
                <br />
                Résultats mesurables.
              </p>
            </div>

            <div className="absolute bottom-[80px] right-6 z-20 w-full max-w-[230px] lg:bottom-[100px] lg:right-[60px] lg:max-w-[260px]">
              <HeroCard />
            </div>
          </div>
        </div>

        {/* Réseaux sociaux en bas au centre */}
        <div className="absolute bottom-10 left-1/2 z-30 flex -translate-x-1/2 gap-4">
          <div aria-hidden className="absolute inset-0 -z-10 scale-150 rounded-full bg-primary/20 blur-2xl" />
          {socials.map(({ href, label, Icon, highlight }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={cn(
                "group relative flex h-11 w-11 items-center justify-center rounded-full border text-white shadow-xl backdrop-blur-md transition-all",
                highlight
                  ? "border-primary bg-primary hover:bg-primary/90"
                  : "border-white/20 bg-white/10 hover:border-primary hover:bg-primary",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "absolute inset-0 -z-10 rounded-full blur-md transition-all",
                  highlight ? "bg-primary/60" : "bg-primary/0 group-hover:bg-primary/40",
                )}
              />
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function GlassStat({ label, value, dot }: { label: string; value: string; dot: string }) {
  return (
    <div className="min-w-[140px] rounded-2xl border border-white/20 bg-white/10 p-5 shadow-lg backdrop-blur-md">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">{label}</span>
        <div className={cn("h-2 w-2 animate-pulse rounded-full", dot)} />
      </div>
      <div className="mt-1 font-heading text-3xl font-black text-white">{value}</div>
    </div>
  );
}

/** Carte de témoignage (premier avis de la liste) ou, à défaut, carte de disponibilité */
function HeroCard() {
  const review = testimonials[0];

  if (review) {
    const initials = review.name
      .split(" ")
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    return (
      <div className="rounded-2xl border border-gray-50 bg-white p-5 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">{initials}</div>
          <div>
            <div className="text-sm font-bold text-ink">{review.name}</div>
            <div className="text-[10px] font-medium text-gray-500">{review.role}</div>
          </div>
        </div>
        <p className="mt-4 text-[13px] italic leading-relaxed text-gray-600">« {review.quote} »</p>
        <div className="mt-4 flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={14} className={i < review.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-gray-50 bg-white p-5 shadow-lg">
      <div className="flex items-center gap-3">
        <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">
          {site.firstName.charAt(0)}
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
        </div>
        <div>
          <div className="text-sm font-bold text-ink">Disponible</div>
          <div className="text-[10px] font-medium text-gray-500">Pour de nouveaux projets</div>
        </div>
      </div>
      <p className="mt-4 text-[13px] italic leading-relaxed text-gray-600">
        « Premier échange gratuit et sans engagement. Je vous réponds personnellement en moins de 24 h. »
      </p>
      <Link href="/contact" className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-bold text-primary hover:underline">
        Réserver un échange <ArrowRight size={14} />
      </Link>
    </div>
  );
}

/* ==================================================================
   MOBILE — cadre de sélection « Figma » avec le titre à l'intérieur
   ================================================================== */
const mobileTiles = [
  { icon: "wordpress", color: "21759B", pos: "left-[17%] top-[50%] -rotate-12" },
  { icon: "nextdotjs", color: "000000", pos: "left-[29%] top-[44%] -rotate-6" },
  { icon: "react", color: "61DAFB", pos: "right-[29%] top-[44%] rotate-6" },
  { icon: "supabase", color: "3ECF8E", pos: "right-[17%] top-[50%] rotate-12" },
];

function HeroMobile() {
  return (
    <section className="block px-5 pb-10 pt-6 md:hidden">
      <div className="relative -mx-5 aspect-[1000/1154] overflow-hidden bg-white [container-type:inline-size]">
        <TopoLines />

        {/* Décorations */}
        <Sparkle className="right-[13%] top-[16%] w-[3.5cqw]" />
        <Sparkle className="bottom-[10%] left-[9%] w-[5cqw]" />
        <DotGrid className="bottom-[22%] left-[9%]" />
        <DotGrid className="bottom-[8%] right-[11%]" />
        <svg aria-hidden viewBox="0 0 40 40" className="absolute left-[16%] top-[35%] w-[6cqw] text-primary/70" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M30 10c-6-6-20-2-20 10s14 14 18 6c3-6-6-9-9-3" />
        </svg>

        {/* Cadre de sélection */}
        <div className="absolute left-[19%] top-[7.5%] z-10 flex h-[19.5%] w-[61%] items-center border-[1.5px] border-primary px-[4cqw]">
          {["-left-[1.6cqw] -top-[1.6cqw]", "-right-[1.6cqw] -top-[1.6cqw]", "-bottom-[1.6cqw] -left-[1.6cqw]", "-bottom-[1.6cqw] -right-[1.6cqw]"].map((pos) => (
            <span key={pos} className={cn("absolute h-[3.2cqw] w-[3.2cqw] border-[1.5px] border-primary bg-white", pos)} />
          ))}
          <svg aria-hidden viewBox="0 0 24 24" className="absolute -bottom-[6cqw] -right-[5cqw] w-[5cqw] text-primary drop-shadow">
            <path d="M3 2l18 8-7.5 2.5L11 20 3 2Z" fill="currentColor" />
          </svg>
          <p role="heading" aria-level={1} className="text-left font-heading text-[7.2cqw] font-extrabold leading-tight">
            <span className="text-ink">Créateur De</span>
            <br />
            <span className="text-ink">Sites </span>
            <span className="text-primary">Internet</span>
          </p>
        </div>

        {/* Logos tech en éventail derrière la photo */}
        {mobileTiles.map((t) => (
          <div
            key={t.icon}
            className={cn(
              "absolute z-[1] flex h-[13cqw] w-[13cqw] items-center justify-center rounded-[2.6cqw] border border-line bg-white shadow-[0_6px_20px_rgba(0,0,0,0.06)]",
              t.pos,
            )}
          >
            <TechLogo src={techIconUrl(t.icon, t.color)} alt="" className="h-[60%] w-[60%]" />
          </div>
        ))}

        {/* Photo */}
        <div className="absolute bottom-0 left-1/2 z-[2] h-[70%] w-[80%] -translate-x-1/2">
          <Image
            src={site.photos.mobile}
            alt={`${site.fullName}, ${site.role.toLowerCase()}`}
            fill
            preload
            sizes={HERO_PHOTO_SIZES}
            className="object-contain object-bottom"
          />
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 z-[3] h-[18%] bg-gradient-to-t from-white via-white/70 to-transparent" />
      </div>

      <div className="mt-2 overflow-hidden" aria-hidden>
        <p className="ghost-text bg-gradient-to-b from-ink/[0.12] to-ink/[0.03] text-center font-heading text-[9vw] font-extrabold leading-none tracking-tight">
          {site.fullName}
        </p>
      </div>

      <div className="mt-6 flex flex-col items-center gap-5">
        <Link
          href="/contact"
          className="group inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-bold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary-hover"
        >
          Discutons de votre projet
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </Link>
        <div className="flex gap-3">
          <MobileStat label="Projets" value={`${site.stats.projects}+`} dot="bg-green-400" />
          <MobileStat label="Expérience" value={`${site.stats.years}+ ans`} dot="bg-primary" />
        </div>
      </div>
    </section>
  );
}

function MobileStat({ label, value, dot }: { label: string; value: string; dot: string }) {
  return (
    <div className="min-w-[130px] rounded-2xl border border-line-soft bg-surface px-4 py-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-widest text-body">{label}</span>
        <div className={cn("h-2 w-2 animate-pulse rounded-full", dot)} />
      </div>
      <div className="mt-0.5 font-heading text-2xl font-black text-ink">{value}</div>
    </div>
  );
}

function Sparkle({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cn("absolute text-primary", className)} fill="currentColor">
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}

function DotGrid({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("absolute grid grid-cols-5 gap-[1.6cqw]", className)}>
      {Array.from({ length: 20 }).map((_, i) => (
        <span key={i} className="h-[0.7cqw] w-[0.7cqw] rounded-full bg-primary/60" />
      ))}
    </div>
  );
}

/** Courbes topographiques très légères en fond */
function TopoLines() {
  return (
    <svg aria-hidden viewBox="0 0 1000 1154" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" stroke="#EEF0F3" strokeWidth="2">
      {Array.from({ length: 9 }).map((_, i) => {
        const y = 80 + i * 125;
        return <path key={i} d={`M-20 ${y} C 200 ${y - 70}, 380 ${y + 90}, 560 ${y + 10} S 880 ${y - 80}, 1020 ${y + 20}`} />;
      })}
    </svg>
  );
}
