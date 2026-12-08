"use client";

import { useEffect, useState } from "react";
import { Eye, PenLine, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  { label: "Envoyé", icon: Send },
  { label: "Lu", icon: Eye },
  { label: "Signé", icon: PenLine },
];

/** Stepper « Envoyé → Lu → Signé » qui se rejoue en boucle */
export function ContractStepper() {
  const [progress, setProgress] = useState(steps.length - 1);

  useEffect(() => {
    const id = setInterval(() => setProgress((p) => (p + 1) % (steps.length + 1)), 1400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex w-full max-w-md items-center justify-between">
      {steps.map(({ label, icon: Icon }, i) => {
        const done = progress >= i;
        const isLast = i === steps.length - 1;
        return (
          <div key={label} className={cn("relative flex items-center", isLast ? "flex-none" : "flex-1")}>
            <div className="relative flex flex-col items-center gap-4">
              {isLast && (
                <div
                  className={cn(
                    "absolute -top-14 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-primary/20 bg-white px-4 py-1.5 text-[11px] font-bold text-primary shadow-[0_8px_20px_color-mix(in_srgb,var(--color-primary)_10%,transparent)] transition-all duration-500",
                    done ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                  )}
                >
                  ✓ CONTRAT SIGNÉ
                </div>
              )}
              <div
                className={cn(
                  "z-10 flex h-16 w-16 items-center justify-center rounded-2xl border-2 transition-all duration-700",
                  done
                    ? "border-primary/20 bg-gradient-to-br from-primary to-primary-light text-white shadow-[0_10px_25px_color-mix(in_srgb,var(--color-primary)_30%,transparent)]"
                    : "border-white/80 bg-white text-[#94A3B8] shadow-[0_4px_15px_rgba(0,0,0,0.03)]",
                )}
              >
                <Icon size={24} />
              </div>
              <span
                className={cn(
                  "absolute top-20 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.15em] transition-colors duration-500",
                  done ? "text-primary" : "text-[#94A3B8]",
                )}
              >
                {label}
              </span>
            </div>
            {!isLast && (
              <div className="mx-4 h-[2px] flex-1 overflow-hidden rounded-full bg-line">
                <div
                  className={cn(
                    "h-full origin-left bg-gradient-to-r from-primary to-primary-light transition-transform duration-700 ease-in-out",
                    progress > i ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
