import type { Location } from "../../types";
import { UNIVERSE_ID } from "./universe";

const MAP_NOTE =
  "Place is canon; its position on this stylized narrative map is illustrative and not geographically precise.";

export const locations: Location[] = [
  {
    id: "tokyo",
    universeId: UNIVERSE_ID,
    name: "Tokyo",
    region: "Japan",
    description:
      "Where it begins. Jotaro's Stand awakens, Kakyoin makes his first move, and Holly falls ill — the reason the group must reach DIO in Egypt.",
    mapPosition: { x: 1478, y: 292 },
    relatedEntityIds: ["jotaro-kujo", "joseph-joestar", "muhammad-avdol", "noriaki-kakyoin", "holly-kujo"],
    relatedEventIds: ["ev-awakening", "ev-kakyoin-school", "ev-holly-ill"],
    canonStatus: "canon",
    evidenceNote: MAP_NOTE,
  },
  {
    id: "hong-kong",
    universeId: UNIVERSE_ID,
    name: "Hong Kong",
    region: "China",
    description:
      "After their flight is sabotaged, the group regroups here. Polnareff challenges them and, once freed from DIO's control, joins the journey.",
    mapPosition: { x: 1262, y: 404 },
    relatedEntityIds: ["jean-pierre-polnareff", "muhammad-avdol", "gray-fly"],
    relatedEventIds: ["ev-tower-of-gray", "ev-polnareff-duel"],
    canonStatus: "canon",
    evidenceNote: MAP_NOTE,
  },
  {
    id: "singapore",
    universeId: UNIVERSE_ID,
    name: "Singapore",
    region: "Southeast Asia",
    description:
      "A waypoint after the sea crossing. Attacks continue even in the group's hotel rooms.",
    mapPosition: { x: 1150, y: 636 },
    relatedEntityIds: ["jean-pierre-polnareff", "noriaki-kakyoin"],
    relatedEventIds: ["ev-singapore"],
    canonStatus: "canon",
    evidenceNote: MAP_NOTE,
  },
  {
    id: "calcutta",
    universeId: UNIVERSE_ID,
    name: "Calcutta",
    region: "India",
    description:
      "The group enters India. Hol Horse and J. Geil ambush them, Avdol falls, and Polnareff finally confronts his sister's killer.",
    mapPosition: { x: 982, y: 436 },
    relatedEntityIds: ["hol-horse", "j-geil", "jean-pierre-polnareff", "muhammad-avdol"],
    relatedEventIds: ["ev-emperor-hanged-man"],
    canonStatus: "canon",
    evidenceNote: MAP_NOTE,
  },
  {
    id: "fog-town",
    universeId: UNIVERSE_ID,
    name: "Fog-bound town",
    region: "Pakistan",
    description:
      "A seemingly quiet town wrapped in fog — in truth a trap laid by Enya, J. Geil's mother.",
    mapPosition: { x: 708, y: 330 },
    relatedEntityIds: ["enya", "jean-pierre-polnareff", "jotaro-kujo"],
    relatedEventIds: ["ev-enya"],
    canonStatus: "canon",
    evidenceNote: MAP_NOTE,
  },
  {
    id: "egyptian-desert",
    universeId: UNIVERSE_ID,
    name: "Egyptian desert",
    region: "Egypt",
    description:
      "The group crosses into Egypt. Iggy arrives, Avdol is revealed to be alive, and the blind assassin N'Doul attacks from beneath the sand.",
    mapPosition: { x: 326, y: 448 },
    relatedEntityIds: ["iggy", "ndoul", "muhammad-avdol", "jotaro-kujo"],
    relatedEventIds: ["ev-egypt-arrival", "ev-ndoul"],
    canonStatus: "derived",
    evidenceNote:
      "Events grouped under one desert marker for readability; in the story they span the approach to and crossing of Egypt. Position illustrative.",
  },
  {
    id: "cairo",
    universeId: UNIVERSE_ID,
    name: "Cairo",
    region: "Egypt",
    description:
      "DIO's mansion and the end of the journey. The final confrontations take place in and around the city at night.",
    mapPosition: { x: 306, y: 318 },
    relatedEntityIds: ["dio", "vanilla-ice", "pet-shop", "iggy", "jotaro-kujo", "noriaki-kakyoin"],
    relatedEventIds: ["ev-pet-shop", "ev-vanilla-ice", "ev-final-battle"],
    canonStatus: "canon",
    evidenceNote: MAP_NOTE,
  },
];
