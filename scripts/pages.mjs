// Construit la version statique pour GitHub Pages dans out/ : npm run build:pages
import { execSync } from "node:child_process";
import { join, relative, sep } from "node:path";
import { cpSync, mkdirSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";

const base = "/lamarck";
// Routes générées par un serveur, refusées par l'export : écartées le temps du build.
const ecartes = ["robots.ts", "sitemap.ts", "opengraph-image.tsx"];
mkdirSync(".hors-export", { recursive: true });
for (const f of ecartes) renameSync(`app/${f}`, `.hors-export/${f}`);
try {
  execSync("npx next build", {
    stdio: "inherit",
    env: { ...process.env, NEXT_PUBLIC_BASE_PATH: base, NEXT_PUBLIC_MAQUETTE_URL: `https://bifflou.github.io${base}` },
  });
} finally {
  for (const f of ecartes) renameSync(`.hors-export/${f}`, `app/${f}`);
  rmSync(".hors-export", { recursive: true });
}
// Sans ce fichier, GitHub Pages ignore le dossier _next.
writeFileSync("out/.nojekyll", "");
// Les planches d'origine ne sont pas servies : seules les tailles réduites le sont.
for (const f of readdirSync("out/planches", { withFileTypes: true })) if (f.isFile()) rmSync(`out/planches/${f.name}`);
// Sous Windows, Next range les fichiers de préchargement en sous-dossiers (__next.a/b.txt)
// alors que le navigateur demande __next.a.b.txt : on les remet à plat.
for (const d of readdirSync("out", { recursive: true, withFileTypes: true })) {
  if (!d.isDirectory() || !d.name.startsWith("__next.")) continue;
  const dossier = join(d.parentPath, d.name);
  for (const f of readdirSync(dossier, { recursive: true, withFileTypes: true }))
    if (f.isFile()) {
      const source = join(f.parentPath, f.name);
      cpSync(source, join(d.parentPath, relative(d.parentPath, source).split(sep).join(".")));
    }
  rmSync(dossier, { recursive: true });
}
