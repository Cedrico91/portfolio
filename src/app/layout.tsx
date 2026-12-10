import type { Metadata, Viewport } from "next";
import { Montserrat, Nunito } from "next/font/google";
import { Analytics } from "@/components/consent/analytics";
import { CookieBanner } from "@/components/consent/cookie-banner";
import { FloatingChat } from "@/components/layout/floating-chat";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { brandName, site } from "@/lib/site";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito-src",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat-src",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${brandName} — ${site.title}`,
    template: `%s | ${brandName}`,
  },
  description: site.description,
  keywords: ["création site web", "développeur web", "site vitrine", "application web", "freelance web", "Bénin", "Afrique"],
  authors: [{ name: site.fullName }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: brandName,
    title: `${site.fullName} — ${brandName}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#2563EB",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${nunito.variable} ${montserrat.variable}`}>
      <body className="flex min-h-screen flex-col bg-white">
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
