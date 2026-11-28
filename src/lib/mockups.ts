import manifest from "./content/mockups.json";

export type Mockups = { tapa: string; abierto: string };

/** Fotos de producto generadas con scripts/mockups (si existen para ese libro). */
export function getMockups(slug: string): Mockups | null {
  return (manifest as Record<string, Mockups>)[slug] ?? null;
}
