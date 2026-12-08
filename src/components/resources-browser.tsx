"use client";

import { useState } from "react";
import { ArrowUpRight, BookOpen, Inbox, Wrench } from "lucide-react";
import { resources, type Resource } from "@/lib/data";
import { cn } from "@/lib/utils";

const filters: { value: Resource["kind"] | "all"; label: string }[] = [
  { value: "all", label: "Tout voir" },
  { value: "formation", label: "Formations" },
  { value: "solution", label: "Solutions" },
];

export function ResourcesBrowser() {
  const [filter, setFilter] = useState<(typeof filters)[number]["value"]>("all");
  const visible = resources.filter((r) => filter === "all" || r.kind === filter);

  return (
    <>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        {filters.map((f) => {
          const count = f.value === "all" ? null : resources.filter((r) => r.kind === f.value).length;
          return (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              aria-pressed={filter === f.value}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-semibold transition-all",
                filter === f.value
                  ? "bg-primary text-white shadow-md shadow-primary/25"
                  : "border border-line bg-white text-ink hover:border-primary hover:text-primary",
              )}
            >
              {f.label}
              {count !== null && ` (${count})`}
            </button>
          );
        })}
      </div>

      <div className="mx-auto max-w-[1200px] pb-12 pt-16 text-left">
        {visible.length === 0 ? (
          <EmptyState title="Bientôt disponible" text="Les premières ressources gratuites arrivent très prochainement." />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((r) => {
              const Icon = r.kind === "formation" ? BookOpen : Wrench;
              return (
                <a
                  key={r.title}
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-[24px] border border-line bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                      <Icon size={22} />
                    </div>
                    <ArrowUpRight size={18} className="text-faint transition-all group-hover:rotate-45 group-hover:text-primary" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-ink">{r.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-body">{r.description}</p>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-[24px] border border-dashed border-line bg-surface p-12 text-center md:p-20">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-primary shadow-sm">
        <Inbox size={24} />
      </div>
      <p className="mt-5 text-xl font-medium text-body">{title}</p>
      <p className="mt-2 text-faint">{text}</p>
    </div>
  );
}
