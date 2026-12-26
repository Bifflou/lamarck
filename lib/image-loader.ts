import { basePath } from "./maquette";

/** Largeurs produites par scripts/images.mjs (mêmes valeurs que `deviceSizes` dans next.config.ts). */
const largeurs = [480, 800, 1200, 1600];

/** Sert les planches déjà réduites : aucun serveur d'images n'est nécessaire. */
export default function chargeur({ src, width }: { src: string; width: number; quality?: number }) {
  const w = largeurs.find((l) => l >= width) ?? largeurs[largeurs.length - 1];
  return `${basePath}${src.replace("/planches/", `/planches/${w}/`)}`;
}
