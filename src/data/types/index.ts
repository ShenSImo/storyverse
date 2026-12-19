/**
 * StoryVerse domain model.
 * These types are universe-agnostic: every IP ships a `UniverseData` bundle
 * built from them, and no UI component should depend on a specific universe.
 */

export type EntityType = "character" | "stand" | "location" | "organization" | "concept";

export type RelationshipType =
  | "ally"
  | "family"
  | "enemy"
  | "uses"
  | "associated_with"
  | "participates_in";

/**
 * canon        – stated directly in the source work.
 * derived      – a reasonable summary or grouping of canon material (e.g. simplified ordering).
 * illustrative – demo/sample data, layout or wording that is not a verified fact.
 */
export type CanonStatus = "canon" | "derived" | "illustrative";

export type MetadataValue = string | number | boolean;

export interface Universe {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  theme: {
    primary: string;
    accent: string;
  };
  availableModules: ModuleId[];
  /** Short labels used to name the "ability" system of this universe (e.g. "Stand"). */
  vocabulary: {
    ability: string;
    abilityPlural: string;
    abilityUser: string;
  };
  sourceNote: string;
}

export type ModuleId = "map" | "characters" | "relationships" | "abilities" | "timeline";

export interface Entity {
  id: string;
  universeId: string;
  type: EntityType;
  name: string;
  description: string;
  image?: string;
  tags: string[];
  metadata?: Record<string, MetadataValue>;
  canonStatus: CanonStatus;
  /** Optional per-entity source note shown in detail panels. */
  evidenceNote?: string;
}

export interface Relationship {
  id: string;
  universeId: string;
  sourceId: string;
  targetId: string;
  type: RelationshipType;
  label: string;
  canonStatus: CanonStatus;
  evidenceNote: string;
}

export interface Location {
  id: string;
  universeId: string;
  name: string;
  region: string;
  description: string;
  /** Position on the universe map plane, in map units (see `MapDefinition`). */
  mapPosition: {
    x: number;
    y: number;
  };
  relatedEntityIds: string[];
  relatedEventIds: string[];
  canonStatus: CanonStatus;
  evidenceNote: string;
}

export interface StoryEvent {
  id: string;
  universeId: string;
  title: string;
  description: string;
  sequence: number;
  locationId?: string;
  participantIds: string[];
  canonStatus: CanonStatus;
  evidenceNote: string;
}

/** Visual definition of a universe map. Shapes are drawn in map units. */
export interface MapDefinition {
  width: number;
  height: number;
  caption: string;
  canonStatus: CanonStatus;
  /** Ordered location ids that form the narrative route line. */
  route: string[];
  /** Extra route bend points keyed by "fromId>toId". */
  routeVia?: Record<string, { x: number; y: number }>;
  land: string[];
  water: string[];
  islands: string[];
  mountains: { x: number; y: number; size: number }[];
  dunes: { x: number; y: number }[];
  labels: { text: string; x: number; y: number; kind: "sea" | "region" }[];
}

export interface FacetDefinition {
  /** metadata key the facet reads */
  key: string;
  label: string;
}

export interface UniverseData {
  universe: Universe;
  characters: Entity[];
  abilities: Entity[];
  organizations: Entity[];
  locations: Location[];
  events: StoryEvent[];
  relationships: Relationship[];
  map: MapDefinition;
  /** Metadata keys used for filter chips in the character / ability explorers. */
  characterFacet: FacetDefinition;
  abilityFacet: FacetDefinition;
}

export type UniverseStatus = "available" | "coming_soon";

export interface UniverseCatalogEntry {
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  status: UniverseStatus;
  theme: { primary: string; accent: string };
  /** Short bullet highlights for the gateway card. */
  highlights?: { icon: "map" | "network" | "spark" | "timeline" | "users"; text: string }[];
  /** Dynamic loader so each universe's data is its own code-split chunk. */
  load?: () => Promise<UniverseData>;
}
