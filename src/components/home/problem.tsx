import { Reveal } from "@/components/ui/motion";
import { ProblemBoard } from "./problem-board";

export function Problem() {
  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <Reveal>
          <div className="rounded-[20px] border border-line bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] md:p-[60px]">
            <span className="inline-block w-fit rounded-full bg-ink px-4 py-1.5 text-[13px] font-semibold text-white">Le problème</span>
            <h2 className="mt-5 max-w-[620px] font-heading text-[25px] font-bold leading-[1.2] text-ink md:text-[30px] lg:text-[35px]">
              Faire créer son site internet, c&apos;est souvent un <span className="text-[#F43F5E]">parcours du combattant</span>.
            </h2>
            <ProblemBoard />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
