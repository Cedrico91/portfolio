import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="ghost-text bg-gradient-to-b from-primary/40 to-primary/5 font-heading text-[120px] font-black leading-none md:text-[180px]">404</p>
      <h1 className="mt-4 font-heading text-3xl font-extrabold text-ink md:text-4xl">
        Page <span className="text-primary">introuvable</span>
      </h1>
      <p className="mt-4 max-w-md text-body">La page que vous cherchez n&apos;existe pas ou a été déplacée.</p>
      <Link
        href="/"
        className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-primary px-8 font-bold text-white shadow-lg transition-all hover:scale-105 hover:bg-primary-hover"
      >
        Retour à l&apos;accueil <ArrowRight size={18} />
      </Link>
    </section>
  );
}
