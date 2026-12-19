import type { Locale, UniverseCatalogEntry } from "../types";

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
    i18n: {
      zh: {
        title: "JoJo的奇妙冒险",
        subtitle: "第三部 · 星尘斗士",
        tagline: "从东京到开罗。十五位角色，十四个替身，一段旅程。",
        highlights: [
          { icon: "map", text: "从东京到开罗的风格化路线地图" },
          { icon: "network", text: "同伴、家族与敌人的关系图谱" },
          { icon: "spark", text: "每个替身都关联到它的使者" },
          { icon: "timeline", text: "按旅程顺序排列的关键事件" },
        ],
      },
    },
    load: () => import("./jojo-part-3").then((m) => m.default),
  },
  {
    slug: "one-piece",
    title: "One Piece",
    subtitle: "Grand Line atlas",
    tagline: "Islands, crews and bounties across the seas.",
    status: "coming_soon",
    i18n: { zh: { title: "海贼王", subtitle: "伟大航路图鉴", tagline: "横跨大海的岛屿、海贼团与悬赏。" } },
    theme: { primary: "#16283A", accent: "#A9C5DB" },
  },
  {
    slug: "dune",
    title: "Dune",
    subtitle: "Arrakis & the Imperium",
    tagline: "Great Houses, sietches and the spice that binds them.",
    status: "coming_soon",
    i18n: { zh: { title: "沙丘", subtitle: "厄拉科斯与帝国", tagline: "大家族、穴地，以及将一切联系起来的香料。" } },
    theme: { primary: "#2E2418", accent: "#D9B98A" },
  },
];

/** Catalog card text in the requested language, falling back to the base text. */
export function localizedCatalogEntry(entry: UniverseCatalogEntry, locale: Locale): UniverseCatalogEntry {
  const tr = entry.i18n?.[locale];
  return tr ? { ...entry, ...tr, highlights: tr.highlights ?? entry.highlights } : entry;
}

export function findCatalogEntry(slug: string | undefined): UniverseCatalogEntry | undefined {
  return catalog.find((u) => u.slug === slug);
}
