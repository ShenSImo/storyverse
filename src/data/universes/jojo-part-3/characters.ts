import type { Entity } from "../../types";
import { UNIVERSE_ID } from "./universe";

const SRC = "Stardust Crusaders (manga & anime)";

function character(
  id: string,
  name: string,
  description: string,
  meta: { role: string; affiliation: string; origin?: string },
  tags: string[],
  evidenceNote = `Role and affiliation as portrayed in ${SRC}.`,
): Entity {
  return {
    id,
    universeId: UNIVERSE_ID,
    type: "character",
    name,
    description,
    tags,
    metadata: { ...meta },
    canonStatus: "canon",
    evidenceNote,
  };
}

export const characters: Entity[] = [
  character(
    "jotaro-kujo",
    "Jotaro Kujo",
    "A stoic high-school student whose Stand awakens at the start of the story. He leads the journey to Egypt to save his mother, Holly.",
    { role: "Protagonist", affiliation: "Joestar Group", origin: "Japan" },
    ["Joestar bloodline", "protagonist"],
  ),
  character(
    "joseph-joestar",
    "Joseph Joestar",
    "Jotaro's grandfather and a veteran of earlier adventures. He organises the expedition and uses his Stand for spirit photography and divination.",
    { role: "Mentor & strategist", affiliation: "Joestar Group", origin: "United States" },
    ["Joestar bloodline", "veteran"],
  ),
  character(
    "muhammad-avdol",
    "Muhammad Avdol",
    "An Egyptian fortune teller and longtime friend of Joseph. He brings deep knowledge of Stands to the group.",
    { role: "Advisor", affiliation: "Joestar Group", origin: "Egypt" },
    ["fortune teller"],
  ),
  character(
    "noriaki-kakyoin",
    "Noriaki Kakyoin",
    "A reserved student first sent by DIO to kill Jotaro. Once freed from DIO's control, he joins the journey as a loyal companion.",
    { role: "Companion", affiliation: "Joestar Group", origin: "Japan" },
    ["former enemy"],
  ),
  character(
    "jean-pierre-polnareff",
    "Jean Pierre Polnareff",
    "A French swordsman searching for the man who killed his younger sister. Freed from DIO's influence, he joins the group in Hong Kong.",
    { role: "Companion", affiliation: "Joestar Group", origin: "France" },
    ["former enemy", "avenger"],
  ),
  character(
    "iggy",
    "Iggy",
    "A Boston Terrier Stand user brought to the group in Egypt. Stubborn and independent, he becomes a decisive ally.",
    { role: "Companion", affiliation: "Joestar Group", origin: "United States" },
    ["animal Stand user"],
  ),
  character(
    "holly-kujo",
    "Holly Kujo",
    "Jotaro's mother and Joseph's daughter. When her own Stand manifests, it slowly sickens her, setting the journey in motion.",
    { role: "Catalyst", affiliation: "Joestar family", origin: "Japan" },
    ["Joestar bloodline"],
  ),
  character(
    "dio",
    "DIO",
    "The central antagonist, resurfacing after a century at the bottom of the sea. From his mansion in Cairo he sends Stand users against the group.",
    { role: "Antagonist", affiliation: "DIO's forces", origin: "England" },
    ["vampire", "antagonist"],
  ),
  character(
    "hol-horse",
    "Hol Horse",
    "A cowboy-styled assassin who prefers working with a partner. He repeatedly crosses paths with the group.",
    { role: "Assassin", affiliation: "DIO's forces" },
    ["recurring"],
  ),
  character(
    "j-geil",
    "J. Geil",
    "A cruel assassin with two right hands — the man Polnareff has been hunting for his sister's death.",
    { role: "Assassin", affiliation: "DIO's forces" },
    ["two right hands"],
  ),
  character(
    "enya",
    "Enya the Hag",
    "An elderly Stand user devoted to DIO and mother of J. Geil. She lures the group into a fog-bound town.",
    { role: "Assassin", affiliation: "DIO's forces" },
    ["J. Geil's mother"],
  ),
  character(
    "ndoul",
    "N'Doul",
    "A blind Stand user and the first of the Egyptian assassins the group meets. He tracks targets by sound across the desert.",
    { role: "Assassin", affiliation: "DIO's forces", origin: "Egypt" },
    ["Egypt arc"],
  ),
  character(
    "vanilla-ice",
    "Vanilla Ice",
    "One of DIO's most fanatical servants, waiting inside the Cairo mansion.",
    { role: "Guardian", affiliation: "DIO's forces" },
    ["Egypt arc", "mansion"],
  ),
  character(
    "pet-shop",
    "Pet Shop",
    "A falcon Stand user that guards the approach to DIO's mansion.",
    { role: "Guardian", affiliation: "DIO's forces", origin: "Egypt" },
    ["animal Stand user", "mansion"],
  ),
  character(
    "gray-fly",
    "Gray Fly",
    "An assassin who strikes the group's flight out of Japan, forcing them to continue overland and by sea.",
    { role: "Assassin", affiliation: "DIO's forces" },
    ["early encounter"],
  ),
];
