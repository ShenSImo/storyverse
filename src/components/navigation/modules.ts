import type { ModuleId, Universe } from "../../data/types";
import { paths } from "../../utils/paths";
import type { IconName } from "../shared/Icon";

export interface ModuleLink {
  id: ModuleId;
  label: string;
  icon: IconName;
  to: string;
  /** NavLink `end` matching — the map lives at the universe root. */
  end: boolean;
}

export function moduleLinks(universe: Universe): ModuleLink[] {
  const all: Record<ModuleId, Omit<ModuleLink, "id">> = {
    map: { label: "World Map", icon: "map", to: paths.map(universe.slug), end: true },
    characters: { label: "Characters", icon: "users", to: paths.characters(universe.slug), end: false },
    relationships: { label: "Relationships", icon: "network", to: paths.relationships(universe.slug), end: false },
    abilities: { label: universe.vocabulary.abilityPlural, icon: "spark", to: paths.abilities(universe.slug), end: false },
    timeline: { label: "Timeline", icon: "timeline", to: paths.timeline(universe.slug), end: false },
  };
  return universe.availableModules.map((id) => ({ id, ...all[id] }));
}
