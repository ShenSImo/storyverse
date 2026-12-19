import type { CanonStatus, Relationship, RelationshipType } from "../../types";
import { UNIVERSE_ID } from "./universe";

let counter = 0;
function rel(
  sourceId: string,
  targetId: string,
  type: RelationshipType,
  label: string,
  evidenceNote: string,
  canonStatus: CanonStatus = "canon",
): Relationship {
  counter += 1;
  return {
    id: `rel-${String(counter).padStart(3, "0")}`,
    universeId: UNIVERSE_ID,
    sourceId,
    targetId,
    type,
    label,
    canonStatus,
    evidenceNote,
  };
}

const uses = (characterId: string, standId: string) =>
  rel(characterId, standId, "uses", "Stand user", "Stand ownership as shown in Stardust Crusaders.");

export const relationships: Relationship[] = [
  // Family
  rel("joseph-joestar", "jotaro-kujo", "family", "Grandfather of", "Family tree stated in the opening chapters."),
  rel("joseph-joestar", "holly-kujo", "family", "Father of", "Family tree stated in the opening chapters."),
  rel("holly-kujo", "jotaro-kujo", "family", "Mother of", "Family tree stated in the opening chapters."),
  rel("enya", "j-geil", "family", "Mother of", "Revealed during the fog-bound town chapters."),

  // Allies
  rel("joseph-joestar", "muhammad-avdol", "ally", "Old friend", "Introduced as Joseph's acquaintance in the Tokyo chapters."),
  rel("jotaro-kujo", "noriaki-kakyoin", "ally", "Travelling companion", "Kakyoin joins after Jotaro frees him from DIO's flesh bud."),
  rel("jotaro-kujo", "jean-pierre-polnareff", "ally", "Travelling companion", "Polnareff joins in Hong Kong."),
  rel("jotaro-kujo", "muhammad-avdol", "ally", "Travelling companion", "Member of the group from the start of the journey."),
  rel("jotaro-kujo", "iggy", "ally", "Reluctant ally", "Iggy joins in Egypt and fights alongside Jotaro against N'Doul."),
  rel("jean-pierre-polnareff", "muhammad-avdol", "ally", "Former rival, then friend", "Avdol defeats Polnareff in Hong Kong; they later fight together."),
  rel("jean-pierre-polnareff", "iggy", "ally", "Comrades in the mansion", "Iggy saves Polnareff during the fight with Vanilla Ice."),
  rel("noriaki-kakyoin", "joseph-joestar", "ally", "Travelling companion", "Kakyoin and Joseph work together in the final battle."),
  rel("hol-horse", "j-geil", "ally", "Partners in an ambush", "Hol Horse and J. Geil attack together in India."),

  // Enemies
  rel("jotaro-kujo", "dio", "enemy", "Final opponent", "Their duel concludes Stardust Crusaders."),
  rel("joseph-joestar", "dio", "enemy", "Bloodline enemy", "Joseph identifies DIO as the threat in the opening chapters."),
  rel("noriaki-kakyoin", "dio", "enemy", "Turned against DIO", "Kakyoin fights DIO in the final battle."),
  rel("jean-pierre-polnareff", "j-geil", "enemy", "Sister's killer", "Polnareff's motive for joining; resolved in India."),
  rel("muhammad-avdol", "hol-horse", "enemy", "Ambushed by", "Avdol falls during Hol Horse's attack in India."),
  rel("jotaro-kujo", "enya", "enemy", "Defeated", "Jotaro defeats Enya in the fog-bound town."),
  rel("jotaro-kujo", "ndoul", "enemy", "Defeated", "Jotaro defeats N'Doul in the desert."),
  rel("jotaro-kujo", "gray-fly", "enemy", "Defeated", "Star Platinum stops Tower of Gray aboard the plane."),
  rel("vanilla-ice", "muhammad-avdol", "enemy", "Killed", "DIO's mansion chapters."),
  rel("vanilla-ice", "iggy", "enemy", "Mortally wounded", "DIO's mansion chapters."),
  rel("jean-pierre-polnareff", "vanilla-ice", "enemy", "Defeated", "DIO's mansion chapters."),
  rel("iggy", "pet-shop", "enemy", "Defeated", "Iggy's fight at the mansion's approach."),

  // Associations
  rel("dio", "holly-kujo", "associated_with", "Cause of her illness", "DIO's awakening triggers Stands in the Joestar bloodline, including Holly's."),
  rel("dio", "noriaki-kakyoin", "associated_with", "Controlled via flesh bud", "Kakyoin's first appearance."),
  rel("dio", "jean-pierre-polnareff", "associated_with", "Controlled via flesh bud", "Polnareff's first appearance."),
  rel("hol-horse", "dio", "associated_with", "Hired assassin", "Hol Horse works for DIO throughout the journey."),
  rel("j-geil", "dio", "associated_with", "Assassin", "J. Geil is sent by DIO."),
  rel("enya", "dio", "associated_with", "Devoted servant", "Enya's loyalty to DIO is central to her chapters."),
  rel("ndoul", "dio", "associated_with", "Devoted servant", "N'Doul serves DIO."),
  rel("vanilla-ice", "dio", "associated_with", "Fanatical servant", "DIO's mansion chapters."),
  rel("pet-shop", "dio", "associated_with", "Mansion guardian", "Pet Shop guards DIO's mansion."),
  rel("gray-fly", "dio", "associated_with", "Assassin", "The first assassin sent after the group's departure."),
  rel(
    "muhammad-avdol",
    "iggy",
    "associated_with",
    "Brought Iggy in (sample)",
    "Illustrative link for the demo: Avdol is credited here with recruiting Iggy; verify before treating as canon.",
    "illustrative",
  ),

  // Stand users
  uses("jotaro-kujo", "star-platinum"),
  uses("joseph-joestar", "hermit-purple"),
  uses("muhammad-avdol", "magicians-red"),
  uses("noriaki-kakyoin", "hierophant-green"),
  uses("jean-pierre-polnareff", "silver-chariot"),
  uses("iggy", "the-fool"),
  uses("dio", "the-world"),
  uses("hol-horse", "emperor"),
  uses("j-geil", "hanged-man"),
  uses("enya", "justice"),
  uses("gray-fly", "tower-of-gray"),
  uses("ndoul", "geb"),
  uses("vanilla-ice", "cream"),
  uses("pet-shop", "horus"),
];
