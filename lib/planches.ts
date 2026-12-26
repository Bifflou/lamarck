/*
  Planches gravées du « Tableau encyclopédique et méthodique des trois règnes de la nature »
  (Bruguière, Lamarck et Bory de Saint-Vincent, Paris, 1791), domaine public, scans Wikimedia Commons.
  Fichiers produits par outils/planches.mjs : trait blanc sur fond transparent.
*/
export const planches = {
  arborescence: { w: 1600, h: 2199, nom: "Euryale" },
  asterie: { w: 1600, h: 2233, nom: "Astérie" },
  bivalves: { w: 1600, h: 2287, nom: "Cythérées" },
  meduses: { w: 1600, h: 2274, nom: "Méduses" },
  oscabrions: { w: 1600, h: 2226, nom: "Oscabrions" },
  oursins: { w: 1600, h: 2179, nom: "Oursins" },
  peignes: { w: 1600, h: 2244, nom: "Peignes" },
  porpite: { w: 1600, h: 2293, nom: "Porpite" },
  "spec-asterie": { w: 1400, h: 1383, nom: "Astérie" },
  "spec-porpite": { w: 1327, h: 1329, nom: "Porpite" },
  "spec-peigne": { w: 1007, h: 979, nom: "Peigne" },
  "spec-oscabrion": { w: 515, h: 857, nom: "Oscabrion" },
  "spec-oursin": { w: 664, h: 671, nom: "Oursin" },
  "spec-meduse": { w: 1400, h: 957, nom: "Méduse" },
  "spec-cloche": { w: 1085, h: 1078, nom: "Méduse, coupe" },
  "spec-bivalve": { w: 695, h: 593, nom: "Cythérée" },
  "spec-coquille": { w: 445, h: 264, nom: "Cythérée, profil" },
} as const;

export type NomPlanche = keyof typeof planches;

export const source = "Tableau encyclopédique et méthodique, 1791";
