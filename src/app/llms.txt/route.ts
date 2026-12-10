import { posts } from "@/content/blog";
import { faqs, services } from "@/lib/data";
import { brandName, site } from "@/lib/site";

/**
 * /llms.txt : résumé factuel du site pour les assistants IA (format llmstxt.org).
 * Facultatif et sans effet sur Google, mais utile aux moteurs IA. Uniquement des faits vérifiables.
 */
export function GET() {
  const url = (path: string) => new URL(path, site.url).toString();
  const body = `# ${site.fullName} — ${site.role}

> ${site.fullName} est développeur web freelance basé à ${site.location}. Il crée des sites vitrines, des boutiques en ligne et des applications web sur mesure, et donne à chaque client un espace pour suivre l'avancement de son projet.

- Marque : ${brandName}
- Zone : ${site.location}, et à distance
- Contact : ${site.email} · ${site.phone} (appels et WhatsApp)
- Technologies : Next.js, React, WordPress, Supabase, Vercel

## Pages

- [Accueil](${url("/")}): présentation et méthode de travail
- [Services](${url("/services")}): prestations proposées
- [Portfolio](${url("/portfolio")}): exemples de projets (projets concept)
- [À propos](${url("/a-propos")}): qui est ${site.fullName}
- [Contact](${url("/contact")}): demande de devis gratuit
${posts.length ? `- [Blog](${url("/blog")}): conseils pour créer son site internet\n` : ""}
## Services

${services.map((s) => `- ${s.title} : ${s.description}`).join("\n")}
${
  posts.length
    ? `
## Articles

${posts.map((p) => `- [${p.title}](${url(`/blog/${p.slug}`)}): ${p.summary ?? p.excerpt}`).join("\n")}
`
    : ""
}
## Questions fréquentes

${faqs.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
