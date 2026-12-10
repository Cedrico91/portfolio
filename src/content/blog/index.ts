/**
 * Articles du blog.
 * Pour ajouter un article : copie un fichier de ce dossier, change son contenu,
 * puis ajoute-le dans la liste `all` ci-dessous. Il apparaît automatiquement
 * sur /blog, sur l'accueil, dans le sitemap et dans les données pour Google.
 */
import { post as etapes } from "./etapes-creation-site-internet";
import { post as facebook } from "./page-facebook-ou-site-internet";
import { post as choisir } from "./site-vitrine-boutique-ou-application-web";

export type Post = {
  slug: string;
  title: string;
  /** Description pour Google (120 à 160 caractères) */
  description: string;
  /** Résumé affiché sur la carte de l'article */
  excerpt: string;
  /** « En bref » : réponse directe et autonome à la question de l'article (2 à 3 phrases) */
  summary?: string;
  /** Date de publication, format AAAA-MM-JJ */
  date: string;
  /** Date de dernière mise à jour, format AAAA-MM-JJ (facultatif) */
  updated?: string;
  /** Contenu en Markdown : ## titre, ### sous-titre, - liste, **gras**, [lien](/page) */
  body: string;
};

const all: Post[] = [choisir, facebook, etapes];

/** Du plus récent au plus ancien */
export const posts = [...all].sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

/** « 2026-12-10 » → « 10 décembre 2026 » */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** Temps de lecture estimé (≈ 200 mots par minute) */
export function readingTime(body: string) {
  const words = body.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min de lecture`;
}
