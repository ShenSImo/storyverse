import type { Universe } from "../../types";

export const UNIVERSE_ID = "jojo-part-3";

export const universe: Universe = {
  id: UNIVERSE_ID,
  slug: "jojo-part-3",
  title: "JoJo's Bizarre Adventure",
  subtitle: "Part 3 · Stardust Crusaders",
  description:
    "A journey from Tokyo to Cairo. Jotaro Kujo, his grandfather Joseph Joestar and their companions travel across Asia to confront DIO, whose return has endangered Jotaro's mother.",
  theme: { primary: "#29213D", accent: "#C6A66B" },
  availableModules: ["map", "characters", "relationships", "abilities", "timeline"],
  vocabulary: { ability: "Stand", abilityPlural: "Stands", abilityUser: "Stand user" },
  sourceNote:
    "Curated sample for a product demo. Facts are short independent summaries of Stardust Crusaders (manga by Hirohiko Araki, 1989–1992; TV anime 2014–2015). Map layout and some groupings are illustrative.",
};
