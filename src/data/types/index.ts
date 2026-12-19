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

export type Locale = "en" | "zh";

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
  /** Original-language name, set when the record is shown in translation. */
  altName?: string;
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
  /** Original-language name, set when the record is shown in translation. */
  altName?: string;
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
  title: string;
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
  /** Optional per-locale overlays; the base data is the default (English) text. */
  translations?: Partial<Record<Locale, UniverseTranslation>>;
}

type TextPatch<T, K extends keyof T> = Partial<Pick<T, K>>;

/**
 * Translation overlay for one locale. Only text fields are translatable;
 * ids, links and positions always come from the base data.
 */
export interface UniverseTranslation {
  universe?: TextPatch<Universe, "title" | "subtitle" | "description" | "sourceNote" | "vocabulary">;
  entities?: Record<string, TextPatch<Entity, "name" | "description" | "tags" | "evidenceNote" | "metadata">>;
  locations?: Record<string, TextPatch<Location, "name" | "region" | "description" | "evidenceNote">>;
  events?: Record<string, TextPatch<StoryEvent, "title" | "description" | "evidenceNote">>;
  /** Keyed by "sourceId>targetId>type" so keys survive re-ordering. */
  relationships?: Record<string, TextPatch<Relationship, "label" | "evidenceNote">>;
  map?: { title?: string; caption?: string; labels?: Record<string, string> };
  facets?: { character?: string; ability?: string };
}

export interface CatalogHighlight {
  icon: "map" | "network" | "spark" | "timeline" | "users";
  text: string;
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
  highlights?: CatalogHighlight[];
  /** Translated card text per locale. */
  i18n?: Partial<Record<Locale, { title?: string; subtitle?: string; tagline?: string; highlights?: CatalogHighlight[] }>>;
  /** Dynamic loader so each universe's data is its own code-split chunk. */
  load?: () => Promise<UniverseData>;
}
