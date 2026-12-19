import type { Entity } from "../../types";
import { UNIVERSE_ID } from "./universe";

/**
 * Stands. `namesake` records the naming motif used in Part 3:
 * most early Stands take Tarot Major Arcana names, the Egypt arc's assassins take Egyptian deities.
 * No numeric power stats are included on purpose.
 */
function stand(
  id: string,
  name: string,
  description: string,
  meta: { namesake: string; namesakeGroup: "Tarot arcana" | "Egyptian deity" | "Other"; form: string },
  tags: string[],
  evidenceNote: string,
): Entity {
  return {
    id,
    universeId: UNIVERSE_ID,
    type: "stand",
    name,
    description,
    tags,
    metadata: { ...meta },
    canonStatus: "canon",
    evidenceNote,
  };
}

const SRC = "Ability summarised from its showcase fights in Stardust Crusaders.";

export const stands: Entity[] = [
  stand(
    "star-platinum",
    "Star Platinum",
    "A humanoid Stand of overwhelming strength, speed and precision. During the final battle it shows the ability to stop time for a moment.",
    { namesake: "The Star", namesakeGroup: "Tarot arcana", form: "Humanoid" },
    ["close range", "time stop"],
    SRC,
  ),
  stand(
    "hermit-purple",
    "Hermit Purple",
    "Thorny purple vines that can bind and climb, and that let Joseph take spirit photographs or read hidden information through devices such as cameras and televisions.",
    { namesake: "The Hermit", namesakeGroup: "Tarot arcana", form: "Vines" },
    ["divination", "utility"],
    SRC,
  ),
  stand(
    "magicians-red",
    "Magician's Red",
    "A bird-headed Stand that creates and controls fire, from searing blasts to flames that sense nearby life.",
    { namesake: "The Magician", namesakeGroup: "Tarot arcana", form: "Humanoid" },
    ["fire"],
    SRC,
  ),
  stand(
    "hierophant-green",
    "Hierophant Green",
    "A Stand that can unravel into long tendrils, slip inside other people to control them, and fire a barrage of gem-like projectiles.",
    { namesake: "The Hierophant", namesakeGroup: "Tarot arcana", form: "Humanoid / tendrils" },
    ["long range", "possession"],
    SRC,
  ),
  stand(
    "silver-chariot",
    "Silver Chariot",
    "An armoured knight wielding a rapier with extraordinary speed. Shedding its armour makes it even faster.",
    { namesake: "The Chariot", namesakeGroup: "Tarot arcana", form: "Armoured knight" },
    ["swordplay", "speed"],
    SRC,
  ),
  stand(
    "the-fool",
    "The Fool",
    "A Stand made of sand that can change shape, form gliding wings and absorb blows.",
    { namesake: "The Fool", namesakeGroup: "Tarot arcana", form: "Sand construct" },
    ["shapeshifting"],
    SRC,
  ),
  stand(
    "the-world",
    "The World",
    "A powerful humanoid Stand whose defining ability is to stop time for several seconds, moving freely while everything else is frozen.",
    { namesake: "The World", namesakeGroup: "Tarot arcana", form: "Humanoid" },
    ["time stop", "close range"],
    SRC,
  ),
  stand(
    "emperor",
    "Emperor",
    "A Stand in the shape of a revolver. Its bullets are part of the Stand and can be steered in flight.",
    { namesake: "The Emperor", namesakeGroup: "Tarot arcana", form: "Revolver" },
    ["ranged", "homing"],
    SRC,
  ),
  stand(
    "hanged-man",
    "Hanged Man",
    "A Stand that exists only inside reflections, leaping between reflective surfaces to strike its targets.",
    { namesake: "The Hanged Man", namesakeGroup: "Tarot arcana", form: "Reflection-bound figure" },
    ["reflections"],
    SRC,
  ),
  stand(
    "justice",
    "Justice",
    "A vast fog Stand able to puppeteer anyone with an open wound, including the dead.",
    { namesake: "Justice", namesakeGroup: "Tarot arcana", form: "Fog" },
    ["control", "area"],
    SRC,
  ),
  stand(
    "tower-of-gray",
    "Tower of Gray",
    "A tiny, insect-like Stand that is extremely fast and precise, used to wreak havoc aboard an airliner.",
    { namesake: "The Tower", namesakeGroup: "Tarot arcana", form: "Insect-like" },
    ["speed", "ambush"],
    SRC,
  ),
  stand(
    "geb",
    "Geb",
    "A Stand made of water that strikes from below the sand with crushing force, guided by its user's acute hearing.",
    { namesake: "Geb", namesakeGroup: "Egyptian deity", form: "Water" },
    ["long range", "Egypt arc"],
    SRC,
  ),
  stand(
    "cream",
    "Cream",
    "A Stand that swallows itself and its user into a void, erasing anything it passes through.",
    { namesake: "—", namesakeGroup: "Other", form: "Void sphere" },
    ["erasure", "Egypt arc"],
    "Ability summarised from the DIO's mansion chapters. Cream does not follow the Tarot or Egyptian-deity naming pattern.",
  ),
  stand(
    "horus",
    "Horus",
    "A Stand that creates and controls ice, launching sharp icicles at intruders.",
    { namesake: "Horus", namesakeGroup: "Egyptian deity", form: "Ice" },
    ["ice", "Egypt arc"],
    SRC,
  ),
];
