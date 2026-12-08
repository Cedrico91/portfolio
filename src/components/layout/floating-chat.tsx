"use client";

import Link from "next/link";
import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { WhatsappIcon } from "@/components/ui/social-icons";
import { site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Bouton rond flottant en bas à gauche, avec pastille « 1 » et mini-fenêtre de contact */
export function FloatingChat() {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-3">
      <div
        className={cn(
          "w-[300px] origin-bottom-left rounded-3xl border border-line bg-white p-5 shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all duration-300",
          open ? "visible scale-100 opacity-100" : "invisible scale-90 opacity-0",
        )}
        role="dialog"
        aria-label="Contact rapide"
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-light text-[15px] font-bold text-white">
              {site.firstName.charAt(0)}
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-[3px] border-white bg-emerald-500" />
          </div>
          <div>
            <p className="text-[14.5px] font-bold text-ink-deep">{site.firstName}</p>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-500">En ligne</p>
          </div>
        </div>
        <p className="mt-4 rounded-[1.25rem] rounded-tl-none bg-surface-alt px-4 py-3 text-[13.5px] font-medium text-[#334155]">
          Bonjour 👋 Vous avez un projet ou une question ? Je vous réponds personnellement en moins de 24 h.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-bold text-white transition-transform hover:scale-[1.02]"
          >
            <WhatsappIcon size={18} /> Écrire sur WhatsApp
          </a>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="flex h-11 items-center justify-center rounded-full border border-primary text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            Démarrer mon projet
          </Link>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setSeen(true);
        }}
        aria-label={open ? "Fermer la fenêtre de contact" : "Ouvrir la fenêtre de contact"}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl active:scale-95"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
        {!seen && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 animate-pulse items-center justify-center rounded-full bg-green-500 text-[10px] font-bold text-white">
            1
          </span>
        )}
      </button>
    </div>
  );
}
