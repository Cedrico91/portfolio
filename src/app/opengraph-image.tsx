import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { brandName, site } from "@/lib/site";

/** Image affichée quand le site est partagé (WhatsApp, Facebook, LinkedIn…) */
export const alt = `${site.fullName} — ${site.role} à ${site.location}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public", site.photos.desktop));
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(120deg, #071330 0%, #0B1F44 45%, #1D4ED8 100%)",
          color: "white",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 0 0 80px", width: 700 }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>
            <span>{site.brand.start}</span>
            <span style={{ color: "#38BDF8", marginLeft: 10 }}>{site.brand.end}</span>
          </div>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, marginTop: 28 }}>{site.fullName}</div>
          <div style={{ fontSize: 40, fontWeight: 700, color: "#38BDF8", marginTop: 16 }}>{site.role}</div>
          <div style={{ fontSize: 26, color: "rgba(255,255,255,0.8)", marginTop: 28, lineHeight: 1.4 }}>
            Sites vitrines · E-commerce · Applications web
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "rgba(255,255,255,0.7)", marginTop: 36 }}>
            {site.location} · {new URL(site.url).host}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse n'accepte que <img> */}
        <img src={photoSrc} alt={brandName} width={520} height={572} style={{ position: "absolute", right: 30, bottom: 0, objectFit: "contain" }} />
      </div>
    ),
    size,
  );
}
