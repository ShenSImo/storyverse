import type { UniverseData } from "../../types";
import { universe } from "./universe";
import { characters } from "./characters";
import { stands } from "./stands";
import { locations } from "./locations";
import { events } from "./events";
import { relationships } from "./relationships";
import { map } from "./map";
import { zh } from "./i18n/zh";

const data: UniverseData = {
  universe,
  characters,
  abilities: stands,
  organizations: [],
  locations,
  events,
  relationships,
  map,
  characterFacet: { key: "affiliation", label: "Affiliation" },
  abilityFacet: { key: "namesakeGroup", label: "Naming motif" },
  translations: { zh },
};

export default data;
