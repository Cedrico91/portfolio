import { ImageResponse } from "next/og";
import { getPost, posts } from "@/content/blog";
import { brandName, site } from "@/lib/site";

/** Image de partage propre à chaque article */
export const alt = `Article du blog de ${site.fullName}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function ArticleImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post?.title ?? brandName;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 80px",
          background: "linear-gradient(120deg, #071330 0%, #0B1F44 50%, #1D4ED8 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontWeight: 700 }}>
          <span>{site.brand.start}</span>
          <span style={{ color: "#38BDF8", marginLeft: 10 }}>{site.brand.end}</span>
          <span style={{ marginLeft: 24, color: "rgba(255,255,255,0.6)", fontWeight: 400 }}>· Blog</span>
        </div>
        <div style={{ display: "flex", fontSize: title.length > 70 ? 56 : 64, fontWeight: 800, lineHeight: 1.15 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 26, color: "rgba(255,255,255,0.75)" }}>
          {site.fullName} · {site.role} à {site.location}
        </div>
      </div>
    ),
    size,
  );
}
