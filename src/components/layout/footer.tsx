import Link from "next/link";
import { Briefcase, Mail, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "@/components/ui/social-icons";
import { CookieSettingsButton } from "@/components/consent/cookie-banner";
import { brandName, footerLinks, site } from "@/lib/site";

const socials = [
  { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
].filter((s) => s.href);

export function Footer() {
  const contacts = [
    { href: `tel:${site.phone.replace(/\s/g, "")}`, label: site.phone, Icon: Phone },
    { href: `mailto:${site.email}`, label: site.email, Icon: Mail },
    ...(site.marketplace.href ? [{ href: site.marketplace.href, label: site.marketplace.label, Icon: Briefcase }] : []),
  ];

  return (
    <footer className="relative overflow-hidden bg-white pt-[60px]">
      <div className="mx-auto max-w-[1240px] px-6 md:px-[60px]">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between md:gap-8">
          <div className="md:w-[40%]">
            <Link href="/" className="font-heading text-2xl font-bold tracking-tight">
              <span className="text-ink">{site.brand.start}</span>{" "}
              <span className="text-primary">{site.brand.end}</span>
            </Link>
            <p className="mt-4 max-w-[340px] text-sm leading-relaxed text-gray-500">
              {site.mission} Votre partenaire pour une présence en ligne qui vous démarque.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-lg bg-line-faint text-gray-600 transition-colors duration-300 hover:bg-primary hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="md:w-[25%]">
            <h3 className="font-heading text-lg font-bold text-ink">Navigation</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-500 transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:w-[25%]">
            <h3 className="font-heading text-lg font-bold text-ink">Contact</h3>
            <ul className="mt-5 flex flex-col gap-4">
              {contacts.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} className="group flex items-center gap-3">
                    <span className="flex shrink-0 items-center justify-center rounded-full bg-primary-cream p-2 text-primary">
                      <Icon size={16} />
                    </span>
                    <span className="text-sm text-gray-600 transition-colors group-hover:text-primary">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Nom de marque géant en filigrane */}
      <div className="mt-10 overflow-hidden" aria-hidden>
        <p className="ghost-text bg-gradient-to-b from-primary/20 to-primary/5 text-center font-heading text-[80px] font-extrabold leading-none md:text-[120px] lg:text-[180px]">
          {brandName}
        </p>
      </div>

      <div className="border-t border-line-faint">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-4 px-6 py-6 text-center md:flex-row md:justify-between md:px-[60px] md:text-left">
          <p className="text-sm text-gray-500">
            © {site.copyrightYear} <span className="font-semibold text-primary">{brandName} — Tous droits réservés.</span>
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            <Link href="/mentions-legales" className="text-sm text-gray-500 transition-colors hover:text-primary">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="text-sm text-gray-500 transition-colors hover:text-primary">
              Confidentialité
            </Link>
            <CookieSettingsButton className="text-sm text-gray-500 transition-colors hover:text-primary" />
          </div>
        </div>
      </div>
    </footer>
  );
}
