import type { Metadata } from "next";
import { EmptyState } from "@/components/resources-browser";
import { FinalCta } from "@/components/home/sections";
import { PageHero } from "@/components/ui/primitives";
import { blogPosts } from "@/lib/data";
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
        subtitle="Ressources, tutoriels et conseils d'expert pour propulser votre business digital au niveau supérieur."
      />
      <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-6 md:px-12">
        {blogPosts.length === 0 ? (
          <EmptyState title="Restez à l'écoute !" text="Les premiers articles seront publiés très prochainement." />
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {blogPosts.map((post) => (
              <article key={post.slug} className="rounded-[24px] border border-line bg-white p-7">
                <p className="text-[12px] font-semibold uppercase tracking-wider text-faint">
                  {post.date} · {post.readingTime}
                </p>
                <h2 className="mt-3 font-heading text-xl font-bold text-ink">{post.title}</h2>
                <p className="mt-3 text-[14.5px] leading-relaxed text-body">{post.excerpt}</p>
              </article>
            ))}
          </div>
        )}
      </section>
      <FinalCta />
    </>
  );
}
