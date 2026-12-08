# Portfolio — Créateur de sites internet

Site portfolio en **Next.js 16 + Tailwind CSS 4**, avec la même structure et les mêmes couleurs que djanatocarlos.com.

## Lancer le site

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de production
npm start          # sert le build de production
```

## Personnaliser

Presque tout se modifie dans **deux fichiers** :

| Fichier | Contenu |
|---|---|
| `src/lib/site.ts` | Nom, logo texte, contacts, WhatsApp, réseaux sociaux, chiffres (projets / années / clients), photos, texte « À propos » |
| `src/lib/data.ts` | Services, projets du portfolio, témoignages, FAQ, technologies, articles de blog, ressources |

Les valeurs provisoires sont marquées `À REMPLACER`.

### Ajouter tes photos

1. Exporte deux **PNG détourés (fond transparent)**, cadrés en buste, d'environ 1000 × 1100 px.
2. Place-les dans `public/images/` (par exemple `photo-desktop.png` et `photo-mobile.png`).
3. Dans `src/lib/site.ts`, remplace :
   ```ts
   photos: {
     desktop: "/images/photo-desktop.png",
     mobile: "/images/photo-mobile.png",
   },
   ```

Le fond dégradé, la carte blanche et le cadre de sélection « Figma » sont dessinés en CSS : il suffit d'une photo détourée.

### Témoignages et blog

Les sections « Ce que disent mes clients » et « Derniers articles » restent **masquées sur l'accueil tant que les listes sont vides**. Ajoute de vrais avis dans `testimonials` (`src/lib/data.ts`) et ils apparaîtront, y compris le premier dans la carte du hero.

### Formulaire de contact

L'assistant en 8 étapes (`/contact`) n'a pas besoin de serveur : à la fin, la demande est envoyée **par WhatsApp ou par e-mail** avec un récapitulatif pré-rempli, vers le numéro et l'adresse définis dans `site.ts`.

## Structure

```
src/
  app/                 pages (accueil, services, portfolio, contact, à propos, blog, ressources, légales)
  components/
    home/              sections de l'accueil (hero, problème, solution, FAQ…)
    layout/            header, footer, bouton de chat flottant
    ui/                logo, boutons, titres, animations au défilement, icônes sociales
    catalog.tsx        liste filtrable (Services / Portfolio)
    contact-wizard.tsx formulaire en 8 étapes
  lib/
    site.ts            configuration personnelle
    data.ts            contenus
```

Les couleurs et polices sont définies dans `src/app/globals.css` (bloc `@theme`) : orange `#E8531E`, bleu nuit `#1A1A2E`, Nunito pour les titres et Montserrat pour le texte.
