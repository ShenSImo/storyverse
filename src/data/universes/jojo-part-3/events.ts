import type { StoryEvent } from "../../types";
import { UNIVERSE_ID } from "./universe";

const ORDER =
  "Ordering follows the general route of the journey; it is a simplified, illustrative sequence rather than a chapter-by-chapter chronology.";

function ev(e: Omit<StoryEvent, "universeId">): StoryEvent {
  return { universeId: UNIVERSE_ID, ...e };
}

export const events: StoryEvent[] = [
  ev({
    id: "ev-awakening",
    title: "A spirit in the cell",
    description:
      "Believing he is possessed by an evil spirit, Jotaro locks himself in a jail cell. Joseph and Avdol arrive and Avdol forces him out by fighting him — revealing that the 'spirit' is a Stand.",
    sequence: 1,
    locationId: "tokyo",
    participantIds: ["jotaro-kujo", "joseph-joestar", "muhammad-avdol", "holly-kujo"],
    canonStatus: "canon",
    evidenceNote: "Opening chapters of Stardust Crusaders. " + ORDER,
  }),
  ev({
    id: "ev-kakyoin-school",
    title: "Kakyoin's attack",
    description:
      "Kakyoin, sent by DIO, attacks Jotaro. Jotaro defeats him and removes the flesh bud DIO planted to control him.",
    sequence: 2,
    locationId: "tokyo",
    participantIds: ["jotaro-kujo", "noriaki-kakyoin", "joseph-joestar", "dio"],
    canonStatus: "canon",
    evidenceNote: "Early Tokyo chapters. " + ORDER,
  }),
  ev({
    id: "ev-holly-ill",
    title: "Holly falls ill",
    description:
      "Holly's Stand manifests but she cannot control it, and it begins to kill her. The group sets out for Egypt to defeat DIO before it is too late.",
    sequence: 3,
    locationId: "tokyo",
    participantIds: ["holly-kujo", "jotaro-kujo", "joseph-joestar", "muhammad-avdol", "noriaki-kakyoin", "dio"],
    canonStatus: "canon",
    evidenceNote: "Tokyo chapters; establishes the journey's deadline. " + ORDER,
  }),
  ev({
    id: "ev-tower-of-gray",
    title: "Sabotage in the sky",
    description:
      "On the flight out of Japan, Gray Fly attacks with Tower of Gray. The plane is forced down near Hong Kong, and the group decides to travel by land and sea instead.",
    sequence: 4,
    locationId: "hong-kong",
    participantIds: ["gray-fly", "jotaro-kujo", "joseph-joestar", "muhammad-avdol", "noriaki-kakyoin"],
    canonStatus: "derived",
    evidenceNote:
      "The fight happens in the air; it is pinned to Hong Kong on this map because that is where the flight ends. " + ORDER,
  }),
  ev({
    id: "ev-polnareff-duel",
    title: "Polnareff's challenge",
    description:
      "Polnareff challenges the group and duels Avdol. After his defeat, Jotaro removes DIO's flesh bud and Polnareff joins to hunt his sister's killer.",
    sequence: 5,
    locationId: "hong-kong",
    participantIds: ["jean-pierre-polnareff", "muhammad-avdol", "jotaro-kujo", "joseph-joestar", "noriaki-kakyoin"],
    canonStatus: "canon",
    evidenceNote: "Hong Kong chapters. " + ORDER,
  }),
  ev({
    id: "ev-singapore",
    title: "Trouble in Singapore",
    description:
      "Arriving in Singapore after the sea crossing, the group faces assassins even inside their hotel.",
    sequence: 6,
    locationId: "singapore",
    participantIds: ["jean-pierre-polnareff", "noriaki-kakyoin", "jotaro-kujo"],
    canonStatus: "illustrative",
    evidenceNote:
      "Simplified summary of the Singapore stop for this demo; participants listed are illustrative, not a complete or verified roster.",
  }),
  ev({
    id: "ev-emperor-hanged-man",
    title: "Emperor and Hanged Man",
    description:
      "Hol Horse and J. Geil ambush the group. Avdol is struck down and presumed dead, and Polnareff, with Kakyoin's help, defeats J. Geil.",
    sequence: 7,
    locationId: "calcutta",
    participantIds: ["hol-horse", "j-geil", "jean-pierre-polnareff", "muhammad-avdol", "noriaki-kakyoin"],
    canonStatus: "canon",
    evidenceNote: "India chapters. " + ORDER,
  }),
  ev({
    id: "ev-enya",
    title: "The fog-bound town",
    description:
      "Enya welcomes the travellers into a town shrouded in fog. Her Stand, Justice, turns the wounded and the dead into puppets until Jotaro sees through the trap.",
    sequence: 8,
    locationId: "fog-town",
    participantIds: ["enya", "jotaro-kujo", "jean-pierre-polnareff", "joseph-joestar", "noriaki-kakyoin"],
    canonStatus: "canon",
    evidenceNote: "Pakistan chapters. " + ORDER,
  }),
  ev({
    id: "ev-egypt-arrival",
    title: "Reinforcements",
    description:
      "As the group reaches Egypt, Avdol reappears alive and Iggy is brought in as a new ally.",
    sequence: 9,
    locationId: "egyptian-desert",
    participantIds: ["muhammad-avdol", "iggy", "joseph-joestar", "jotaro-kujo", "jean-pierre-polnareff", "noriaki-kakyoin"],
    canonStatus: "derived",
    evidenceNote:
      "Avdol's return and Iggy's arrival are canon; combining them into one event at one map marker is a simplification. " + ORDER,
  }),
  ev({
    id: "ev-ndoul",
    title: "Geb beneath the sand",
    description:
      "N'Doul attacks from far across the desert with Geb, wounding Kakyoin's eyes. Jotaro, carried by Iggy's The Fool, closes the distance and defeats him.",
    sequence: 10,
    locationId: "egyptian-desert",
    participantIds: ["ndoul", "jotaro-kujo", "iggy", "noriaki-kakyoin", "dio"],
    canonStatus: "canon",
    evidenceNote: "First Egypt chapters. " + ORDER,
  }),
  ev({
    id: "ev-pet-shop",
    title: "The guardian of the mansion",
    description:
      "Iggy is pursued by Pet Shop, the falcon guarding DIO's mansion, and wins a brutal fight beneath the streets.",
    sequence: 11,
    locationId: "cairo",
    participantIds: ["iggy", "pet-shop"],
    canonStatus: "canon",
    evidenceNote: "Cairo chapters. " + ORDER,
  }),
  ev({
    id: "ev-vanilla-ice",
    title: "Into the void",
    description:
      "Inside the mansion, Vanilla Ice and Cream kill Avdol and fatally wound Iggy. Polnareff, saved by Iggy, defeats Vanilla Ice.",
    sequence: 12,
    locationId: "cairo",
    participantIds: ["vanilla-ice", "muhammad-avdol", "iggy", "jean-pierre-polnareff"],
    canonStatus: "canon",
    evidenceNote: "DIO's mansion chapters. " + ORDER,
  }),
  ev({
    id: "ev-final-battle",
    title: "The World",
    description:
      "Kakyoin uncovers the secret of DIO's Stand at the cost of his life. Jotaro faces DIO alone, enters stopped time himself, and defeats him; Holly recovers.",
    sequence: 13,
    locationId: "cairo",
    participantIds: ["dio", "jotaro-kujo", "noriaki-kakyoin", "joseph-joestar", "jean-pierre-polnareff", "holly-kujo"],
    canonStatus: "canon",
    evidenceNote: "Final chapters of Stardust Crusaders. " + ORDER,
  }),
];
