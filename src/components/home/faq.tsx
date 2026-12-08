"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { ArrowButton } from "@/components/ui/primitives";
import { faqs } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="mx-auto max-w-[1240px] px-6 py-12 md:px-12">
      <div className="mb-16 flex flex-col items-center space-y-4 text-center">
        <div className="text-[13px] font-bold uppercase tracking-[0.2em] text-primary">FAQ</div>
        <h2 className="font-heading text-[25px] font-bold leading-[1.1] text-ink md:text-[30px] lg:text-[35px]">
          Questions <span className="text-primary">Fréquentes</span>
        </h2>
        <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-body">
          Tout ce que vous devez savoir pour lancer votre projet sereinement.
        </p>
      </div>

      <div className="mx-auto max-w-[900px] space-y-3">
        {faqs.map(({ icon: Icon, question, answer }, i) => {
          const isOpen = open === i;
          const panelId = `faq-panel-${i}`;
          return (
            <div
              key={question}
              className={cn(
                "group relative rounded-2xl border bg-white px-5 shadow-sm transition-all duration-300 md:px-6",
                isOpen ? "border-primary/30 shadow-xl shadow-primary/5" : "border-slate-200",
              )}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center gap-4 py-5 text-left text-base font-semibold md:text-lg"
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 transition-colors group-hover:text-primary",
                      isOpen ? "text-primary" : "text-slate-600",
                    )}
                  >
                    <Icon size={18} />
                  </span>
                  <span className="flex-1 text-slate-800">{question}</span>
                  <span
                    className={cn(
                      "ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                      isOpen ? "rotate-45 bg-primary text-white" : "bg-slate-100 text-slate-600 group-hover:bg-primary/10",
                    )}
                  >
                    <Plus size={16} />
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                className={cn(
                  "grid transition-all duration-300 ease-out",
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  <p className="pb-6 pl-14 pr-2 text-[15px] leading-relaxed text-body">{answer}</p>
                </div>
              </div>
            </div>
          );
        })}

        <div className="mt-16 flex flex-col items-center justify-between gap-8 rounded-[2.5rem] border border-line-soft bg-surface p-8 md:flex-row md:p-10">
          <div className="space-y-2 text-center md:text-left">
            <h4 className="font-heading text-[22px] font-bold text-ink">Une autre question ?</h4>
            <p className="text-base text-body">Je réponds personnellement en moins de 24 heures.</p>
          </div>
          <ArrowButton href="/contact" className="shrink-0">
            Poser ma question
          </ArrowButton>
        </div>
      </div>
    </section>
  );
}
