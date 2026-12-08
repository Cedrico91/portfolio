"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { SectionHeader } from "@/components/ui/primitives";
import { testimonials } from "@/lib/data";

/** Carrousel d'avis clients — masqué tant que la liste est vide */
export function Testimonials() {
  const track = useRef<HTMLDivElement>(null);

  if (testimonials.length === 0) return null;

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  const navButton =
    "flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white shadow-sm transition-all hover:border-primary hover:text-primary";

  return (
    <section className="border-t border-line-faint bg-white py-12">
      <div className="mx-auto max-w-[1240px] px-6 md:px-12">
        <SectionHeader
          title="Ce que disent"
          accent="mes clients"
          subtitle="La satisfaction de mes clients est ma meilleure publicité et mon moteur quotidien."
          action={
            <div className="flex items-center gap-4">
              <button type="button" onClick={() => scroll(-1)} aria-label="Avis précédent" className={navButton}>
                <ChevronLeft size={20} />
              </button>
              <button type="button" onClick={() => scroll(1)} aria-label="Avis suivant" className={navButton}>
                <ChevronRight size={20} />
              </button>
            </div>
          }
        />
        <div ref={track} className="hide-scrollbar -mx-2 flex snap-x snap-mandatory gap-6 overflow-x-auto px-2 pb-6">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex w-[85%] shrink-0 snap-start flex-col rounded-[24px] border border-line bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.03)] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <Quote size={28} className="text-primary/30" />
              <blockquote className="mt-4 flex-1 text-[15px] italic leading-relaxed text-[#374151]">« {t.quote} »</blockquote>
              <div className="mt-6 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className={i < t.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"} />
                ))}
              </div>
              <figcaption className="mt-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                  {t.name
                    .split(" ")
                    .map((p) => p[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-bold text-ink">{t.name}</div>
                  <div className="text-[12px] text-body">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
