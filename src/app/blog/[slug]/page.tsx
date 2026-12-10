import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from "lucide-react";
import { FinalCta } from "@/components/home/sections";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb";
import { formatDate, getPost, posts, readingTime } from "@/content/blog";
import { markdownToHtml } from "@/lib/markdown";
import { jsonLdString, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const base = pageMetadata({ title: post.title, description: post.description, path: `/blog/${post.slug}` });
  return {
    ...base,
    // Le titre d'un article est déjà long : pas de suffixe « | Cédric ADIKO »
    title: { absolute: post.title },
    authors: [{ name: site.fullName, url: site.url }],
    openGraph: {
      ...base.openGraph,
      type: "article",
      title: post.title,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [site.fullName],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { html, headings } = markdownToHtml(post.body);
  const url = new URL(`/blog/${post.slug}`, site.url).toString();
  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    ...(post.summary ? { abstract: post.summary } : {}),
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: "fr",
    mainEntityOfPage: url,
    url,
    image: `${url}/opengraph-image`,
    author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.fullName, url: site.url },
    publisher: { "@id": `${site.url}/#person` },
  };

  return (
    <>
      <BreadcrumbJsonLd
        trail={[
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(articleJsonLd) }} />

      <article className="bg-white">
        <header className="relative overflow-hidden pb-10 pt-12 md:pt-16">
          <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
          <div className="relative mx-auto max-w-[760px] px-6">
            <nav aria-label="Fil d'Ariane" className="text-sm text-faint">
              <Link href="/" className="hover:text-primary">
                Accueil
              </Link>
              <span className="mx-2">›</span>
              <Link href="/blog" className="hover:text-primary">
                Blog
              </Link>
            </nav>
            <h1 className="mt-6 font-heading text-3xl font-extrabold leading-tight text-ink md:text-5xl">{post.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-body">{post.excerpt}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-faint">
              <span className="font-semibold text-ink">{site.fullName}</span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays size={15} />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={15} />
                {readingTime(post.body)}
              </span>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[760px] px-6 pb-16">
          {post.summary && (
            <aside aria-labelledby="en-bref" className="mb-8 rounded-[20px] border-l-4 border-primary bg-primary-soft p-6">
              <p id="en-bref" className="font-heading text-sm font-bold uppercase tracking-wider text-primary">
                En bref
              </p>
              <p className="mt-2 text-[16px] leading-relaxed text-ink">{post.summary}</p>
            </aside>
          )}
          {headings.length > 2 && (
            <nav aria-label="Sommaire" className="mb-10 rounded-[20px] border border-line bg-surface p-6">
              <p className="font-heading text-sm font-bold uppercase tracking-wider text-ink">Sommaire</p>
              <ol className="mt-3 space-y-1.5 text-[15px]">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="text-body hover:text-primary">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="article-content" dangerouslySetInnerHTML={{ __html: html }} />

          <div className="mt-12 flex flex-col gap-4 rounded-[24px] bg-primary-soft p-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-heading text-lg font-bold text-ink">Un projet de site internet ?</p>
              <p className="mt-1 text-[15px] text-body">Premier échange gratuit et sans engagement, réponse sous 24 h.</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-white transition-colors hover:bg-primary-hover"
            >
              Demander un devis <ArrowRight size={16} />
            </Link>
          </div>

          {others.length > 0 && (
            <section className="mt-14">
              <h2 className="font-heading text-xl font-bold text-ink">À lire aussi</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {others.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="group rounded-[20px] border border-line p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-faint">{readingTime(p.body)}</p>
                    <p className="mt-2 font-heading font-bold text-ink group-hover:text-primary">{p.title}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <Link href="/blog" className="mt-10 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">
            <ArrowLeft size={16} /> Tous les articles
          </Link>
        </div>
      </article>
      <FinalCta />
    </>
  );
}
