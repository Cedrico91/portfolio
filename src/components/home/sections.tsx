import Link from "next/link";
import { ArrowRight, Code } from "lucide-react";
import { ServiceCard } from "@/components/cards";
import { ArrowButton, SectionHeader, TechLogo } from "@/components/ui/primitives";
import { CountUp, Reveal } from "@/components/ui/motion";
import { WhatsappIcon } from "@/components/ui/social-icons";
import { services, techIconUrl, technologies } from "@/lib/data";
import { formatDate, posts as blogPosts, readingTime } from "@/content/blog";
import { site, whatsappLink } from "@/lib/site";

/* ---------------- Services ---------------- */
export function ServicesPreview() {
  return (
    <section className="border-t border-line-faint bg-white py-12">
      <div className="mx-auto max-w-[1240px] px-6 md:px-12">
        <Reveal>
          <SectionHeader
            title="Mes"
            accent="services"
            subtitle="Des solutions adaptées à chaque besoin et à chaque budget."
            action={<ArrowButton href="/services">Voir tous mes services</ArrowButton>}
          />
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 100} className="h-full">
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Technologies : arbre SVG qui se dessine ---------------- */
export function Technologies() {
  const count = technologies.length;
  const xs = technologies.map((_, i) => 10 + (80 / (count - 1)) * i);

  return (
    <section className="bg-white pb-6 pt-12">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <Reveal>
          <h2 className="text-center font-heading text-[28px] font-bold text-ink md:text-[32px]">
            Les technologies que <span className="text-primary">j&apos;utilise</span>
          </h2>
          <p className="mt-3 text-center text-[16px] text-body">
            Je maîtrise un ensemble d&apos;outils modernes pour répondre à tous types de projets
          </p>
        </Reveal>

        <div className="relative mx-auto mt-10 w-full max-w-[1100px]">
          <div className="relative mt-1 h-[300px] md:h-[380px]">
            <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              <path d="M 50 15 L 50 28" fill="none" stroke="#E5E7EB" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              <path
                d="M 50 15 L 50 28"
                pathLength={100}
                className="draw-line stroke-primary"
                fill="none"
                strokeWidth="0.25"
                strokeLinecap="round"
              />
              {xs.map((x, i) => {
                const d = `M 50 28 C 50 58, ${x} 48, ${x} 84`;
                return (
                  <g key={i}>
                    <path d={d} fill="none" stroke="#E5E7EB" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                    <path
                      d={d}
                      pathLength={100}
                      className="draw-line stroke-primary"
                      style={{ animationDelay: `${0.3 + Math.abs(x - 50) / 100}s` }}
                      fill="none"
                      strokeWidth="0.25"
                      strokeLinecap="round"
                    />
                  </g>
                );
              })}
            </svg>

            <div className="absolute left-1/2 top-0 -translate-x-1/2">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-[0_10px_30px_color-mix(in_srgb,var(--color-primary)_35%,transparent)] md:h-16 md:w-16">
                <Code size={26} />
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-4 z-10 h-16 md:h-20">
              {technologies.map((t, i) => (
                <div
                  key={t.name}
                  className="group absolute bottom-0 -translate-x-1/2 cursor-default transition-transform duration-300 hover:-translate-y-2 hover:scale-110"
                  style={{ left: `${xs[i]}%` }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/20 bg-white shadow-sm md:h-14 md:w-14">
                    <TechLogo src={techIconUrl(t.icon, t.color)} alt={t.name} className="h-5 w-5 md:h-6 md:w-6" />
                  </div>
                  <span className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-medium text-body opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {t.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Chiffres clés ---------------- */
export function Stats() {
  const stats = [
    { value: site.stats.years, label: "Ans d'expérience" },
    { value: site.stats.projects, label: "Projets livrés" },
    { value: site.stats.clients, label: "Clients satisfaits" },
  ];
  return (
    <section className="bg-white pb-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <Reveal>
          <div className="rounded-[24px] border border-line-soft bg-surface px-6 py-10 md:py-12">
            <div className="grid grid-cols-2 gap-y-8 text-center md:grid-cols-3 md:gap-y-0">
              {stats.map((s, i) => (
                <div key={s.label} className={i > 0 ? "md:border-l md:border-line md:px-4" : "md:px-4"}>
                  <span className="font-heading text-4xl font-bold text-primary md:text-5xl">
                    <CountUp value={s.value} />
                  </span>
                  <p className="mt-2 text-[15px] text-body">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Blog (masqué tant qu'il n'y a pas d'article) ---------------- */
export function BlogPreview() {
  if (blogPosts.length === 0) return null;
  return (
    <section className="border-t border-line-faint bg-white py-12">
      <div className="mx-auto max-w-[1240px] px-6 md:px-12">
        <Reveal>
          <SectionHeader
            title="Derniers articles"
            accent="du blog"
            subtitle="Ressources, tutoriels et conseils d'expert pour propulser votre business digital au niveau supérieur."
            action={<ArrowButton href="/blog">Voir tous les articles</ArrowButton>}
          />
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.slice(0, 3).map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group rounded-[24px] border border-line bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-xl">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-faint">
                {formatDate(post.date)} · {readingTime(post.body)}
              </p>
              <h3 className="mt-3 font-heading text-xl font-bold text-ink group-hover:text-primary">{post.title}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-body">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Appel à l'action final ---------------- */
export function FinalCta() {
  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-white px-6 py-16 text-center shadow-[0_12px_40px_rgba(0,0,0,0.06)] md:px-12 md:py-24">
            <CtaArcs />
            <div className="relative z-10 mx-auto max-w-4xl">
              <h2 className="font-heading text-[34px] font-extrabold leading-[1.05] text-ink md:text-[48px] lg:text-[60px]">
                Votre idée mérite d&apos;exister.
                <span className="mt-1 block font-black text-primary">Parlons-en.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg font-medium leading-relaxed text-body md:text-xl">
                Premier échange gratuit et sans engagement. Transformons ensemble votre vision en réalité.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
                <Link
                  href="/contact"
                  className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-primary px-8 text-lg font-bold text-white shadow-lg transition-all hover:scale-105 hover:bg-primary-hover sm:w-auto"
                >
                  Démarrer mon projet <ArrowRight size={18} />
                </Link>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full border border-primary bg-transparent px-8 text-lg font-bold text-primary transition-all hover:scale-105 hover:bg-primary hover:text-white sm:w-auto"
                >
                  <WhatsappIcon size={20} /> Discuter sur WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Deux arcs bleus flous dans les coins (remplace l'image de fond de l'original) */
function CtaArcs() {
  return (
    <>
      <CornerArc id="cta-arc-left" className="-left-[90px] -top-[70px] md:-left-[110px] md:-top-[50px]" />
      <CornerArc id="cta-arc-right" className="-right-[90px] top-[55%] rotate-180 md:-right-[110px] md:top-[30%]" />
    </>
  );
}

/** Anneau ouvert (210°) dont une extrémité s'efface, avec un halo flou */
function CornerArc({ id, className }: { id: string; className?: string }) {
  const d = "M 240.9 97.5 A 105 105 0 1 1 45 150";
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 300"
      className={`pointer-events-none absolute h-[200px] w-[200px] md:h-[300px] md:w-[300px] ${className ?? ""}`}
    >
      <defs>
        <linearGradient id={`${id}-grad`} x1="1" y1="0" x2="0.35" y2="0.75">
          <stop offset="0" style={{ stopColor: "var(--accent-stop-1)" }} stopOpacity="0" />
          <stop offset="0.45" style={{ stopColor: "var(--accent-stop-2)" }} />
          <stop offset="1" style={{ stopColor: "var(--accent-stop-3)" }} />
        </linearGradient>
        <filter id={`${id}-glow`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      <path d={d} fill="none" stroke={`url(#${id}-grad)`} strokeWidth="44" filter={`url(#${id}-glow)`} opacity="0.5" />
      <path d={d} fill="none" stroke={`url(#${id}-grad)`} strokeWidth="34" />
    </svg>
  );
}
