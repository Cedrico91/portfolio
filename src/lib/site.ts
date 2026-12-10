/**
 * Configuration centrale du site.
 * Tout ce qui est personnel (nom, contacts, chiffres, photos) se modifie ici.
 * Les valeurs marquées « À REMPLACER » sont des emplacements provisoires.
 */
export const site = {
  // Logo texte : `start` en bleu nuit, `end` en bleu vif (« Goce » + « dev »)
  brand: { start: "Goce", end: "dev" },
  fullName: "Cédric ADIKO",
  firstName: "Cédric",
  role: "Créateur de sites internet",
  location: "Cotonou, Bénin", // À CONFIRMER
  url: "https://cedricadiko.vercel.app",
  // Code de vérification Google Search Console (méthode « Balise HTML » : la valeur de content="…")
  googleVerification: "sncj7sCEoU7civa5HZDf4cCd6tUho1_WqmqLi7JoPSg",

  title: "Solutions web d'exception + un suivi de projet incomparable",
  description:
    "Je crée votre site ou application de A à Z et vous donne accès à votre propre espace client — suivi en temps réel, contrat en ligne, corrections en un clic.",
  mission: "Transformer vos idées en solutions digitales (sites, applications) qui convertissent.",

  email: "adikocedric62@gmail.com",
  phone: "+229 01 91 11 79 35",
  whatsapp: "2290191117935", // numéro international sans « + » ni espaces
  whatsappMessage: "Bonjour, j'ai un projet à discuter.",

  socials: {
    // Laisser une valeur vide ("") masque le bouton correspondant partout sur le site
    facebook: "https://www.facebook.com/profile.php?id=100079205307909",
    instagram: "", // À AJOUTER si tu as un compte Instagram
    linkedin: "https://www.linkedin.com/in/c%C3%A9dric-adiko-a64706388/",
  },
  // Profil sur une plateforme freelance (ComeUp, Malt, Fiverr…). Laisser `href` vide pour masquer.
  marketplace: { label: "Mon profil ComeUp", href: "" },

  // Chiffres affichés dans le hero et la bande de statistiques — À REMPLACER par tes vrais chiffres
  stats: { projects: 10, years: 2, clients: 10 },

  // Photos (PNG détouré, fond transparent). Remplacer par tes fichiers dans /public/images
  photos: {
    desktop: "/images/portrait-hero.png", // portrait buste détouré, 1196×1315 px
    mobile: "/images/portrait-hero.png", // portrait buste détouré, 1196×1315 px
  },

  // Texte de la page « À propos » — À REMPLACER par ton histoire
  about: [
    "Je suis développeur web et designer, passionné par la création de sites qui ne sont pas seulement beaux, mais qui apportent de vrais résultats à ceux qui les utilisent.",
    "Après avoir accompagné des entrepreneurs, des associations et des PME, j'ai constaté la même frustration partout : des projets sans suivi, des échanges qui se perdent et aucun cadre clair. J'ai donc construit ma façon de travailler autour de la transparence.",
    "Chaque client dispose de son propre espace pour suivre l'avancement, valider les étapes, signer son contrat en ligne et demander des corrections en un clic.",
  ],

  copyrightYear: 2026,
} as const;

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/ressources", label: "Ressources" },
] as const;

export const footerLinks = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
] as const;

export function whatsappLink(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const brandName = `${site.brand.start} ${site.brand.end}`;
