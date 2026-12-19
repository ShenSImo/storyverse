import type { UniverseCatalogEntry } from "../types";

/**
 * The universe catalog. Each available universe lazy-loads its own data module,
 * so adding an IP means adding a folder + one entry here.
 */
export const catalog: UniverseCatalogEntry[] = [
  {
    slug: "jojo-part-3",
    title: "JoJo's Bizarre Adventure",
    subtitle: "Part 3 · Stardust Crusaders",
    tagline: "Tokyo to Cairo. Fifteen characters, fourteen Stands, one journey.",
    status: "available",
    theme: { primary: "#29213D", accent: "#C6A66B" },
    highlights: [
      { icon: "map", text: "A stylized map of the route from Tokyo to Cairo" },
      { icon: "network", text: "A relationship graph of allies, family and enemies" },
      { icon: "spark", text: "Every Stand, linked to its user" },
      { icon: "timeline", text: "Key events in journey order" },
    ],
    load: () => import("./jojo-part-3").then((m) => m.default),
  },
  {
    slug: "one-piece",
    title: "One Piece",
    subtitle: "Grand Line atlas",
    tagline: "Islands, crews and bounties across the seas.",
    status: "coming_soon",
    theme: { primary: "#16283A", accent: "#A9C5DB" },
  },
  {
    slug: "dune",
    title: "Dune",
    subtitle: "Arrakis & the Imperium",
    tagline: "Great Houses, sietches and the spice that binds them.",
    status: "coming_soon",
    theme: { primary: "#2E2418", accent: "#D9B98A" },
  },
];

export function findCatalogEntry(slug: string | undefined): UniverseCatalogEntry | undefined {
  return catalog.find((u) => u.slug === slug);
}
