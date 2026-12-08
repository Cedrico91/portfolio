import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Logo texte : « Goce » bleu nuit + « dev » bleu vif */
export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("font-heading text-xl font-black tracking-tighter text-ink", className)}>
      {site.brand.start}{" "}
      <span className="text-primary">{site.brand.end}</span>
    </Link>
  );
}

/** Bouton signature : pilule blanche + rond bleu nuit avec flèche à droite */
export function ArrowButton({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-between gap-4 rounded-full border border-[#D1D5DB] bg-white py-2 pl-7 pr-2 text-[15px] font-semibold text-ink transition-all hover:border-primary hover:text-primary",
        className,
      )}
    >
      {children}
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-colors group-hover:bg-primary">
        <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

/** Petit badge-pilule au-dessus des titres (« La solution », « FAQ »…) */
export function DotBadge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary/5 px-4 py-1.5 backdrop-blur-sm",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
      <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-primary">{children}</span>
    </div>
  );
}

/** Titre de section : un mot-clé en couleur principale, sous-titre gris, action optionnelle à droite */
export function SectionHeader({
  title,
  accent,
  subtitle,
  action,
  center = false,
}: {
  title: string;
  accent: string;
  subtitle?: string;
  action?: ReactNode;
  center?: boolean;
}) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col justify-between gap-8",
        center ? "items-center text-center" : "lg:flex-row lg:items-center",
      )}
    >
      <div className={cn("max-w-2xl", center && "mx-auto")}>
        <h2 className="font-heading text-[25px] font-bold leading-[1.1] text-ink md:text-[30px] lg:text-[35px]">
          {title} <span className="text-primary">{accent}</span>
        </h2>
        {subtitle && <p className="mt-4 text-[17px] leading-relaxed text-body">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** En-tête des pages internes (Services, Portfolio, Ressources…) */
export function PageHero({
  badge,
  title,
  accent,
  subtitle,
  children,
}: {
  badge: string;
  title: string;
  accent?: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-white pb-10 pt-16 md:pt-20">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1240px] px-6 text-center md:px-12">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
          {badge}
        </span>
        <h1 className="mx-auto font-heading text-4xl font-extrabold leading-tight text-ink md:text-5xl lg:text-6xl">
          {title} {accent && <span className="text-primary">{accent}</span>}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-body md:text-lg">{subtitle}</p>
        {children}
      </div>
    </section>
  );
}

/** Icône de technologie (servie par cdn.simpleicons.org) */
export function TechLogo({ src, alt, className }: { src: string; alt: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- petites icônes SVG externes, pas besoin d'optimisation
  return <img src={src} alt={alt} className={className} loading="lazy" width={24} height={24} />;
}
