// Réduit chaque planche de public/planches aux largeurs utilisées par lib/image-loader.ts.
// À relancer après un changement de planche : npm run images
import { mkdirSync, readdirSync } from "node:fs";
import sharp from "sharp";

const dir = "public/planches";
for (const w of [480, 800, 1200, 1600]) {
  mkdirSync(`${dir}/${w}`, { recursive: true });
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".webp")))
    await sharp(`${dir}/${f}`)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 75, alphaQuality: 80 })
      .toFile(`${dir}/${w}/${f}`);
}
