"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ProjectCard, ServiceCard } from "@/components/cards";
import { categories, projects, services, type CategoryKey } from "@/lib/data";
import { cn } from "@/lib/utils";

type Kind = "services" | "projects";

/**
 * Liste filtrable partagée par les pages Services et Portfolio :
 * recherche + puces de catégories (mobile) / barre latérale avec cases à cocher (desktop).
 */
export function CatalogBrowser({ kind }: { kind: Kind }) {
  const items = useMemo(
    () =>
      kind === "services"
        ? services.map((s) => ({ key: s.slug, category: s.category, text: `${s.title} ${s.description} ${s.features.join(" ")}` }))
        : projects.map((p) => ({ key: p.slug, category: p.category, text: `${p.title} ${p.client} ${p.description} ${p.tags.join(" ")}` })),
    [kind],
  );

  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<CategoryKey[]>([]);

  const usedCategories = useMemo(
    () => (Object.keys(categories) as CategoryKey[]).filter((c) => items.some((i) => i.category === c)),
    [items],
  );
  const counts = useMemo(() => {
    const map = new Map<CategoryKey, number>();
    items.forEach((i) => map.set(i.category, (map.get(i.category) ?? 0) + 1));
    return map;
  }, [items]);

  const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const visibleKeys = new Set(
    items
      .filter((i) => (selected.length === 0 || selected.includes(i.category)) && normalize(i.text).includes(normalize(query.trim())))
      .map((i) => i.key),
  );

  const toggle = (c: CategoryKey) => setSelected((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  const allLabel = kind === "services" ? "Tous les services" : "Tous les projets";

  const searchInput = (className: string) => (
    <div className="relative">
      <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Rechercher…"
        aria-label="Rechercher"
        className={cn(
          "w-full rounded-xl border border-line py-2.5 pl-9 pr-8 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 [&::-webkit-search-cancel-button]:hidden",
          className,
        )}
      />
      {query && (
        <button
          type="button"
          onClick={() => setQuery("")}
          aria-label="Effacer la recherche"
          className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-faint hover:text-ink"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );

  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-[1240px] px-6 md:px-12">
        {/* Mobile : recherche + puces */}
        <div className="mb-8 space-y-4 lg:hidden">
          {searchInput("bg-white")}
          <div className="hide-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6">
            <button
              type="button"
              onClick={() => setSelected([])}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                selected.length === 0 ? "bg-primary text-white" : "border border-line bg-white text-ink",
              )}
            >
              Tous
            </button>
            {usedCategories.map((c) => {
              const active = selected.includes(c);
              const { label, color } = categories[c];
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => toggle(c)}
                  aria-pressed={active}
                  className="shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all"
                  style={active ? { backgroundColor: color, borderColor: color, color: "#fff" } : { borderColor: `${color}40`, color }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex gap-10">
          {/* Desktop : barre latérale */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-28 space-y-8 rounded-[24px] border border-line-soft bg-surface p-6">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-body">Rechercher</p>
                {searchInput("bg-white")}
              </div>
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-body">Catégories</p>
                <div className="space-y-1">
                  <label className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 hover:bg-white">
                    <span className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={selected.length === 0}
                        onChange={() => setSelected([])}
                        className="h-4 w-4 cursor-pointer accent-primary"
                      />
                      <span className={cn("text-sm font-medium", selected.length === 0 ? "text-primary" : "text-ink")}>{allLabel}</span>
                    </span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-body">{items.length}</span>
                  </label>
                  {usedCategories.map((c) => {
                    const active = selected.includes(c);
                    const { label, color } = categories[c];
                    return (
                      <label key={c} className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 hover:bg-white">
                        <span className="flex items-center gap-3">
                          <input type="checkbox" checked={active} onChange={() => toggle(c)} className="h-4 w-4 cursor-pointer" style={{ accentColor: color }} />
                          <span className="text-sm font-medium text-ink">{label}</span>
                        </span>
                        <span
                          className="rounded-full px-2 py-0.5 text-xs font-semibold transition-all"
                          style={active ? { backgroundColor: color, color: "#fff" } : { backgroundColor: `${color}14`, color }}
                        >
                          {counts.get(c)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <p className="mb-6 text-sm text-body">
              <span className="font-bold text-ink">{visibleKeys.size}</span> {kind === "services" ? "service(s)" : "projet(s)"}
            </p>
            {visibleKeys.size === 0 ? (
              <div className="rounded-[24px] border border-dashed border-line bg-surface py-24 text-center text-body">
                Aucun résultat. Essayez une autre recherche.
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {kind === "services"
                  ? services.filter((s) => visibleKeys.has(s.slug)).map((s) => <ServiceCard key={s.slug} service={s} />)
                  : projects.filter((p) => visibleKeys.has(p.slug)).map((p) => <ProjectCard key={p.slug} project={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
