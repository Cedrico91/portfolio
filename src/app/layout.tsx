import type { Metadata, Viewport } from "next";
import { Montserrat, Nunito } from "next/font/google";
import { Analytics } from "@/components/consent/analytics";
import { CookieBanner } from "@/components/consent/cookie-banner";
import { FloatingChat } from "@/components/layout/floating-chat";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { services } from "@/lib/data";
import { jsonLdString } from "@/lib/seo";
import { brandName, site } from "@/lib/site";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito-src",
  subsets: ["latin"],
  display: "swap",
  // Police variable : un seul fichier couvre toutes les graisses
});

const montserrat = Montserrat({
  variable: "--font-montserrat-src",
  subsets: ["latin"],
  display: "swap",
  // Police variable : un seul fichier couvre toutes les graisses
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Création de sites internet à Cotonou | ${site.fullName}`,
    template: `%s | ${site.fullName}`,
  },
  description: `Développeur web freelance à Cotonou, je crée vos sites vitrines, boutiques en ligne et applications web, avec un espace client pour suivre votre projet.`,
  applicationName: brandName,
  keywords: [
    "création site internet Cotonou",
    "création site web Bénin",
    "développeur web Cotonou",
    "développeur web freelance Bénin",
    "site vitrine",
    "boutique en ligne",
    "application web",
    "Next.js",
    "WordPress",
    site.fullName,
    brandName,
  ],
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: `${site.fullName} — ${brandName}`,
    title: `${site.fullName} — ${site.role} à ${site.location}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.fullName} — ${site.role}`,
    description: site.description,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  ...(site.googleVerification ? { verification: { google: site.googleVerification } } : {}),
};

/** Données structurées (schema.org) : aident Google à comprendre qui tu es et ce que tu proposes */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.fullName,
      jobTitle: "Développeur web freelance",
      url: site.url,
      image: new URL(site.photos.desktop, site.url).toString(),
      email: site.email,
      knowsLanguage: "fr",
      telephone: site.phone,
      address: { "@type": "PostalAddress", addressLocality: "Cotonou", addressCountry: "BJ" },
      sameAs: Object.values(site.socials).filter(Boolean),
      knowsAbout: ["Création de sites internet", "Next.js", "React", "WordPress", "Supabase", "E-commerce"],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#business`,
      name: brandName,
      description: site.description,
      url: site.url,
      image: new URL(site.photos.desktop, site.url).toString(),
      email: site.email,
      telephone: site.phone,
      address: { "@type": "PostalAddress", addressLocality: "Cotonou", addressCountry: "BJ" },
      areaServed: [{ "@type": "Country", name: "Bénin" }, "Afrique de l'Ouest"],
      founder: { "@id": `${site.url}/#person` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services de création web",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.description, url: `${site.url}/services` },
        })),
      },
      sameAs: Object.values(site.socials).filter(Boolean),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: `${site.fullName} — ${brandName}`,
      inLanguage: "fr",
      publisher: { "@id": `${site.url}/#person` },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#2563EB",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${nunito.variable} ${montserrat.variable}`}>
      <body className="flex min-h-screen flex-col bg-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
        {/* Sans JavaScript, les blocs animés restent visibles */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Header />
        <main className="flex-grow pt-24">{children}</main>
        <Footer />
        <FloatingChat />
        <CookieBanner />
        <Analytics />
      </body>
    </html>
  );
}
