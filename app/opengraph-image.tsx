import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { lamarckLogoPaths } from "@/components/LamarckLogo";

// Aperçu affiché lors d'un partage (LinkedIn, messageries).
export const alt = "Lamarck Group, conseil en transformation des banques et des entreprises";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logo = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 402.52 70.87" fill="#F4F7FC">${lamarckLogoPaths}</svg>`,
)}`;

// Police du site pour l'aperçu. Repli silencieux si le réseau manque au build.
async function loadSchibsted(): Promise<ArrayBuffer | null> {
  "use cache";
  try {
    const css = await (
      await fetch("https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@500&display=swap")
    ).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    return src ? await (await fetch(src)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

async function loadPlanche(): Promise<string> {
  "use cache";
  const file = await readFile(join(process.cwd(), "public/planches/partage.png"));
  return `data:image/png;base64,${file.toString("base64")}`;
}

export default async function OpengraphImage() {
  const [font, planche] = await Promise.all([loadSchibsted(), loadPlanche()]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0C2D6B",
          color: "#F4F7FC",
          fontFamily: font ? "Schibsted Grotesk" : undefined,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={planche} width={700} height={692} alt="" style={{ position: "absolute", right: -150, top: -30 }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={270} height={48} alt="" />
        <div style={{ display: "flex", fontSize: 66, lineHeight: 1.02, letterSpacing: "-0.035em", maxWidth: 560 }}>
          Conseil en transformation des banques et des entreprises
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font ? [{ name: "Schibsted Grotesk", data: font, weight: 500, style: "normal" }] : undefined,
    },
  );
}
