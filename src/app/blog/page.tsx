import type { Metadata } from "next";
import { EmptyState } from "@/components/resources-browser";
import { FinalCta } from "@/components/home/sections";
import { PageHero } from "@/components/ui/primitives";
import Link from "next/link";
import { formatDate, posts as blogPosts, readingTime } from "@/content/blog";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Blog : conseils pour votre site internet",
  description: `Tutoriels et conseils pour créer, améliorer et faire connaître votre site internet ou votre boutique en ligne, par ${site.fullName}.`,
  path: "/blog",
  noindex: blogPosts.length === 0,
});

export default function BlogPage() {
  return (
    <>
      <BreadcrumbJsonLd name="Blog" path="/blog" />
      <PageHero
        badge="Blog"
        title="Le"
        accent="Blog"
        subtitle="Conseils concrets pour créer, améliorer et faire connaître votre site internet, sans jargon."
      />
      <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-6 md:px-12">
        {blogPosts.length === 0 ? (
          <EmptyState title="Restez à l'écoute !" text="Les premiers articles seront publiés très prochainement." />
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-[24px] border border-line bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <p className="text-[12px] font-semibold uppercase tracking-wider text-faint">
                  <time dateTime={post.date}>{formatDate(post.date)}</time> · {readingTime(post.body)}
                </p>
                <h2 className="mt-3 font-heading text-xl font-bold text-ink group-hover:text-primary">{post.title}</h2>
                <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-body">{post.excerpt}</p>
                <span className="mt-5 text-sm font-bold text-primary">Lire l&apos;article →</span>
              </Link>
            ))}
          </div>
        )}
      </section>
      <FinalCta />
    </>
  );
}
