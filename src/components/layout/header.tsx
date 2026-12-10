"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { Logo } from "@/components/ui/primitives";
import { FacebookIcon, InstagramIcon, WhatsappIcon } from "@/components/ui/social-icons";
import { navLinks, site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="fixed left-0 right-0 top-4 z-[60] px-4 transition-all duration-500 md:px-6">
      <div
        className={cn(
          "mx-auto mt-2 flex max-w-[1100px] items-center justify-between rounded-full border border-line bg-white px-6 transition-all duration-500",
          scrolled ? "py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.08)]" : "py-3 shadow-[0_4px_20px_rgba(0,0,0,0.06)]",
        )}
      >
        <Logo />

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "group relative text-[13px] font-bold uppercase tracking-wider transition-colors hover:text-primary",
                  active ? "text-primary" : "text-ink",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full",
                    active ? "w-full" : "w-0",
                  )}
                />
              </Link>
            );
          })}
          <div className="flex items-center gap-4 border-l border-black/10 pl-4">
            <Link
              href="/contact"
              className="inline-flex h-9 items-center rounded-full bg-ink px-6 text-sm font-medium text-white shadow-lg transition-colors hover:bg-primary"
            >
              Me contacter
            </Link>
          </div>
        </nav>

        {/* Mobile : réseaux + burger */}
        <div className="flex items-center gap-3 md:hidden">
          <div className="flex items-center gap-3.5">
            <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-ink transition-colors hover:text-primary">
              <FacebookIcon />
            </a>
            {site.socials.instagram && (
              <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-ink transition-colors hover:text-primary">
                <InstagramIcon />
              </a>
            )}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-ink transition-colors hover:text-primary">
              <WhatsappIcon />
            </a>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Ouvrir le menu"
            aria-expanded={open}
            className="group relative flex h-11 w-11 items-center justify-center rounded-2xl border border-ink/10 bg-ink transition-all duration-300 hover:bg-primary active:scale-90"
          >
            <span className="relative flex h-[14px] w-[22px] flex-col items-end justify-between">
              <span className="h-[2.5px] w-full rounded-full bg-white transition-all duration-300 group-hover:w-1/2" />
              <span className="h-[2.5px] w-3/4 rounded-full bg-white transition-all duration-300 group-hover:w-full" />
              <span className="h-[2.5px] w-1/2 rounded-full bg-white transition-all duration-300 group-hover:w-full" />
            </span>
          </button>
        </div>
      </div>

      {/* Menu mobile plein écran */}
      <div
        className={cn(
          "fixed inset-0 z-50 flex flex-col bg-white px-6 pb-10 pt-8 transition-all duration-500 md:hidden",
          open ? "visible opacity-100" : "invisible -translate-y-4 opacity-0",
        )}
      >
        <div className="flex items-center justify-between">
          <Logo className="text-2xl" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Fermer le menu"
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white transition-colors hover:bg-primary"
          >
            <X size={20} />
          </button>
        </div>
        <nav className="mt-12 flex flex-col gap-2">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
              className={cn(
                "flex items-center justify-between border-b border-line-faint py-4 font-heading text-3xl font-extrabold transition-all duration-500",
                open ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0",
                isActive(link.href) ? "text-primary" : "text-ink",
              )}
            >
              {link.label}
              <ArrowRight size={22} className="text-primary" />
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          onClick={() => setOpen(false)}
          className="mt-auto flex h-14 items-center justify-center rounded-full bg-primary text-lg font-bold text-white shadow-lg"
        >
          Me contacter
        </Link>
      </div>
    </header>
  );
}
