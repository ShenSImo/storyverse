import type { ModuleId, Universe } from "../../data/types";
import { paths } from "../../utils/paths";
import type { IconName } from "../shared/Icon";
import type { Translate } from "../../i18n";

export interface ModuleLink {
  id: ModuleId;
  label: string;
  /** Label for the compact mobile tab bar. */
  shortLabel?: string;
  icon: IconName;
  to: string;
  /** NavLink `end` matching — the map lives at the universe root. */
  end: boolean;
}

export function moduleLinks(universe: Universe, t: Translate): ModuleLink[] {
  const all: Record<ModuleId, Omit<ModuleLink, "id">> = {
    map: { label: t("module.map"), shortLabel: t("module.mapShort"), icon: "map", to: paths.map(universe.slug), end: true },
    characters: { label: t("module.characters"), icon: "users", to: paths.characters(universe.slug), end: false },
    relationships: { label: t("module.relationships"), icon: "network", to: paths.relationships(universe.slug), end: false },
    abilities: { label: universe.vocabulary.abilityPlural, icon: "spark", to: paths.abilities(universe.slug), end: false },
    timeline: { label: t("module.timeline"), icon: "timeline", to: paths.timeline(universe.slug), end: false },
  };
  return universe.availableModules.map((id) => ({ id, ...all[id] }));
}
