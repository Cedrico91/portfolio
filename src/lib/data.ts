import {
  AppWindow,
  CircleQuestionMark,
  Clock,
  GraduationCap,
  LayoutDashboard,
  Lightbulb,
  Palette,
  PenLine,
  Rocket,
  ShoppingBag,
  Store,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------
   Catégories (une couleur par catégorie, utilisée par les filtres)
   ------------------------------------------------------------------ */
export const categories = {
  "site-vitrine": { label: "Site vitrine", color: "#3B82F6" },
  "e-commerce": { label: "E-commerce", color: "#10B981" },
  "application-web": { label: "Application web", color: "#8B5CF6" },
  "landing-page": { label: "Landing page", color: "#F59E0B" },
  lms: { label: "LMS", color: "#EC4899" },
  formation: { label: "Formation", color: "#14B8A6" },
  maintenance: { label: "Maintenance", color: "#64748B" },
  design: { label: "Design", color: "#E8531E" },
} as const;

export type CategoryKey = keyof typeof categories;

/* ------------------------------------------------------------------
   Services
   ------------------------------------------------------------------ */
export type Service = {
  slug: string;
  title: string;
  category: CategoryKey;
  icon: LucideIcon;
  description: string;
  features: string[];
  price: string;
};

export const services: Service[] = [
  {
    slug: "site-vitrine",
    title: "Site vitrine professionnel",
    category: "site-vitrine",
    icon: Store,
    description: "Présentez votre activité avec un site élégant, rapide et pensé pour transformer vos visiteurs en clients.",
    features: ["Jusqu'à 6 pages", "Design sur mesure", "Optimisé mobile & SEO"],
    price: "Sur devis",
  },
  {
    slug: "boutique-en-ligne",
    title: "Boutique en ligne",
    category: "e-commerce",
    icon: ShoppingBag,
    description: "Vendez vos produits 24h/24 avec paiement Mobile Money et carte, gestion des stocks et des commandes.",
    features: ["Paiement Mobile Money & carte", "Gestion des commandes", "Tableau de bord vendeur"],
    price: "Sur devis",
  },
  {
    slug: "application-web",
    title: "Application web sur mesure",
    category: "application-web",
    icon: AppWindow,
    description: "Une solution métier taillée pour votre organisation : réservations, CRM, tableaux de bord, espaces membres.",
    features: ["Authentification & rôles", "Base de données", "Tableaux de bord"],
    price: "Sur devis",
  },
  {
    slug: "landing-page",
    title: "Landing page qui convertit",
    category: "landing-page",
    icon: Rocket,
    description: "Une page unique, ultra-ciblée, pour lancer une offre, un produit ou une campagne publicitaire.",
    features: ["Copywriting orienté conversion", "Formulaire & WhatsApp", "Livraison rapide"],
    price: "Sur devis",
  },
  {
    slug: "plateforme-lms",
    title: "Plateforme de formation (LMS)",
    category: "lms",
    icon: GraduationCap,
    description: "Vendez vos formations en ligne : cours vidéo, quiz, suivi des apprenants et certificats.",
    features: ["Cours & modules", "Paiement intégré", "Suivi des apprenants"],
    price: "Sur devis",
  },
  {
    slug: "maintenance",
    title: "Maintenance & évolution",
    category: "maintenance",
    icon: Wrench,
    description: "Mises à jour, sauvegardes, sécurité et petites évolutions : votre site reste rapide et protégé.",
    features: ["Sauvegardes régulières", "Mises à jour de sécurité", "Support prioritaire"],
    price: "Abonnement mensuel",
  },
  {
    slug: "design-ui-ux",
    title: "Design UI/UX & maquettes",
    category: "design",
    icon: Palette,
    description: "Maquettes Figma, identité visuelle et parcours utilisateur pensés avant la moindre ligne de code.",
    features: ["Maquettes Figma", "Charte graphique", "Prototype cliquable"],
    price: "Sur devis",
  },
  {
    slug: "formation-wordpress",
    title: "Formation : gérer son site",
    category: "formation",
    icon: PenLine,
    description: "Apprenez à modifier vos textes, images et articles en toute autonomie, à votre rythme.",
    features: ["Sessions individuelles", "Support vidéo", "Guide PDF"],
    price: "Sur devis",
  },
];

/* ------------------------------------------------------------------
   Projets (portfolio) — projets FICTIFS (concepts) en attendant les vraies réalisations.
   `cover` : chemin d'une capture dans /public/projects (laisser vide = maquette générée)
   ------------------------------------------------------------------ */
export type Project = {
  slug: string;
  title: string;
  client: string;
  category: CategoryKey;
  description: string;
  tags: string[];
  url?: string;
  cover?: string;
};

export const projects: Project[] = [
  {
    slug: "saveurs-du-golfe",
    title: "Saveurs du Golfe",
    client: "Projet concept · Restaurant",
    category: "site-vitrine",
    description: "Site vitrine pour un restaurant de Cotonou : menu en ligne, galerie photo et réservation de table par WhatsApp.",
    tags: ["Next.js", "Tailwind", "SEO"],
  },
  {
    slug: "kente-store",
    title: "Kente Store",
    client: "Projet concept · Mode africaine",
    category: "e-commerce",
    description: "Boutique de prêt-à-porter en wax : catalogue filtrable, panier et paiement Mobile Money (MTN, Moov).",
    tags: ["WordPress", "WooCommerce", "Mobile Money"],
  },
  {
    slug: "scolaris",
    title: "Scolaris",
    client: "Projet concept · Établissement scolaire",
    category: "application-web",
    description: "Gestion scolaire en ligne : inscriptions, notes, bulletins PDF, espace parents et espace enseignants.",
    tags: ["Next.js", "Supabase", "PDF"],
  },
  {
    slug: "fitzone",
    title: "FitZone — Lancement",
    client: "Projet concept · Salle de sport",
    category: "landing-page",
    description: "Landing page d'ouverture avec compte à rebours, offre de pré-inscription et formulaire relié à WhatsApp.",
    tags: ["React", "Vercel"],
  },
  {
    slug: "academie-digitale",
    title: "Académie Digitale",
    client: "Projet concept · Formateur en ligne",
    category: "lms",
    description: "Plateforme de formation : cours vidéo, quiz, suivi de progression et certificats téléchargeables.",
    tags: ["WordPress", "LearnDash", "Paiement"],
  },
  {
    slug: "immo-benin",
    title: "ImmoBénin",
    client: "Projet concept · Agence immobilière",
    category: "application-web",
    description: "Annonces de location et de vente avec recherche par quartier, carte interactive et prise de rendez-vous.",
    tags: ["Next.js", "Supabase", "Maps"],
  },
  {
    slug: "cabinet-horizon",
    title: "Cabinet Horizon",
    client: "Projet concept · Cabinet de conseil",
    category: "design",
    description: "Refonte d'identité visuelle : logo, charte graphique et maquettes Figma du nouveau site.",
    tags: ["Figma", "Branding"],
  },
  {
    slug: "clinique-bien-etre",
    title: "Clinique Bien-Être",
    client: "Projet concept · Santé",
    category: "site-vitrine",
    description: "Site vitrine d'une clinique : présentation des services, équipe médicale et demande de rendez-vous en ligne.",
    tags: ["WordPress", "Elementor"],
  },
];

/* ------------------------------------------------------------------
   Témoignages — ajoute ici de VRAIS avis clients.
   Tant que la liste est vide, la section est masquée sur l'accueil.
   ------------------------------------------------------------------ */
export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
};

export const testimonials: Testimonial[] = [];

/* ------------------------------------------------------------------
   Articles de blog — vide pour l'instant (section masquée sur l'accueil)
   ------------------------------------------------------------------ */
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
};

export const blogPosts: BlogPost[] = [];

/* ------------------------------------------------------------------
   Ressources (formations & outils partagés)
   ------------------------------------------------------------------ */
export type Resource = {
  title: string;
  kind: "formation" | "solution";
  description: string;
  href: string;
};

export const resources: Resource[] = [];

/* ------------------------------------------------------------------
   Technologies (icônes : https://simpleicons.org)
   ------------------------------------------------------------------ */
export const technologies = [
  { name: "WordPress / Elementor", icon: "wordpress", color: "2EA0D6" },
  { name: "Next.js / React", icon: "react", color: "61DAFB" },
  { name: "Supabase", icon: "supabase", color: "3ECF8E" },
  { name: "Claude Code / IA", icon: "claude", color: "D97757" },
  { name: "Vercel", icon: "vercel", color: "000000" },
  { name: "GitHub", icon: "github", color: "181717" },
] as const;

export function techIconUrl(icon: string, color: string) {
  return `https://cdn.simpleicons.org/${icon}/${color}`;
}

/* ------------------------------------------------------------------
   FAQ
   ------------------------------------------------------------------ */
export const faqs: { icon: LucideIcon; question: string; answer: string }[] = [
  {
    icon: Wallet,
    question: "Combien coûte la création d'un site web ?",
    answer:
      "Chaque projet est unique : le prix dépend du nombre de pages, des fonctionnalités (paiement, réservation, espace membre…) et du niveau de personnalisation. Après un premier échange gratuit, je vous envoie un devis clair et détaillé, sans frais cachés.",
  },
  {
    icon: Clock,
    question: "Combien de temps faut-il pour créer un site ?",
    answer:
      "Comptez en moyenne 1 à 2 semaines pour une landing page, 2 à 4 semaines pour un site vitrine et 4 à 8 semaines pour une boutique ou une application. Vous suivez chaque étape en temps réel depuis votre espace client.",
  },
  {
    icon: LayoutDashboard,
    question: "Est-ce que je pourrai modifier mon site moi-même ?",
    answer:
      "Oui. Je vous livre un site facile à administrer et je vous forme à son utilisation : textes, images, articles, produits. Et si vous préférez déléguer, je propose aussi une formule de maintenance.",
  },
  {
    icon: Lightbulb,
    question: "Je n'ai pas d'idée précise. Pouvez-vous m'aider ?",
    answer:
      "Bien sûr ! C'est même le cas le plus fréquent. Lors de notre premier échange, nous clarifions ensemble vos objectifs, votre cible et le contenu nécessaire. Je vous propose ensuite une structure et une maquette avant tout développement.",
  },
  {
    icon: CircleQuestionMark,
    question: "Comment se passe le paiement ?",
    answer:
      "Le projet démarre après signature du contrat en ligne et versement d'un acompte. Le solde est réglé à la livraison. Les paiements sont possibles par Mobile Money, virement ou carte.",
  },
];
