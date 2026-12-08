import type { ReactNode } from "react";
import { PageHero } from "@/components/ui/primitives";

export function LegalPage({ title, accent, intro, children }: { title: string; accent: string; intro: string; children: ReactNode }) {
  return (
    <>
      <PageHero badge="Informations légales" title={title} accent={accent} subtitle={intro} />
      <section className="mx-auto max-w-[820px] px-6 pb-20 pt-4">
        <div className="space-y-10 rounded-[24px] border border-line bg-white p-8 text-[15px] leading-relaxed text-body md:p-12 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-3 [&_strong]:text-ink">
          {children}
        </div>
      </section>
    </>
  );
}
