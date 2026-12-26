/*
  Publication de la maquette (GitHub Pages) : chemin de base et adresse publique.
  Renseignés par scripts/pages.mjs ; vides en local.
*/
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const maquetteUrl = process.env.NEXT_PUBLIC_MAQUETTE_URL ?? "";
export const estMaquette = maquetteUrl !== "";
