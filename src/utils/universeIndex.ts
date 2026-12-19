import type { Entity, Location, Relationship, StoryEvent, UniverseData } from "../data/types";

export interface Connection {
  relationship: Relationship;
  other: Entity;
  /** "out" when the entity is the relationship source. */
  direction: "out" | "in";
}

export interface UniverseIndex extends UniverseData {
  entityById: Map<string, Entity>;
  locationById: Map<string, Location>;
  eventById: Map<string, StoryEvent>;
  eventsInOrder: StoryEvent[];
  connectionsOf(entityId: string): Connection[];
  abilityOf(characterId: string): Entity | undefined;
  userOfAbility(abilityId: string): Entity | undefined;
  eventsFor(entityId: string): StoryEvent[];
  locationsFor(entityId: string): Location[];
}

/** Build lookup tables once per universe so views never scan raw arrays by name. */
export function buildUniverseIndex(data: UniverseData): UniverseIndex {
  const entities = [...data.characters, ...data.abilities, ...data.organizations];
  const entityById = new Map(entities.map((e) => [e.id, e]));
  const locationById = new Map(data.locations.map((l) => [l.id, l]));
  const eventById = new Map(data.events.map((e) => [e.id, e]));
  const eventsInOrder = [...data.events].sort((a, b) => a.sequence - b.sequence);

  const relsByEntity = new Map<string, Relationship[]>();
  for (const r of data.relationships) {
    for (const id of [r.sourceId, r.targetId]) {
      const list = relsByEntity.get(id) ?? [];
      list.push(r);
      relsByEntity.set(id, list);
    }
  }

  const connectionsOf = (entityId: string): Connection[] =>
    (relsByEntity.get(entityId) ?? [])
      .filter((r) => r.type !== "uses" && r.type !== "participates_in")
      .flatMap((r) => {
        const otherId = r.sourceId === entityId ? r.targetId : r.sourceId;
        const other = entityById.get(otherId);
        return other ? [{ relationship: r, other, direction: r.sourceId === entityId ? "out" : "in" } as Connection] : [];
      });

  const abilityOf = (characterId: string) => {
    const r = data.relationships.find((x) => x.type === "uses" && x.sourceId === characterId);
    return r ? entityById.get(r.targetId) : undefined;
  };

  const userOfAbility = (abilityId: string) => {
    const r = data.relationships.find((x) => x.type === "uses" && x.targetId === abilityId);
    return r ? entityById.get(r.sourceId) : undefined;
  };

  const eventsFor = (entityId: string) => {
    const user = entityById.get(entityId)?.type === "stand" ? userOfAbility(entityId)?.id : undefined;
    const ids = new Set([entityId, user].filter(Boolean) as string[]);
    return eventsInOrder.filter((e) => e.participantIds.some((p) => ids.has(p)));
  };

  const locationsFor = (entityId: string) =>
    data.locations.filter(
      (l) =>
        l.relatedEntityIds.includes(entityId) ||
        eventsFor(entityId).some((e) => e.locationId === l.id),
    );

  return {
    ...data,
    entityById,
    locationById,
    eventById,
    eventsInOrder,
    connectionsOf,
    abilityOf,
    userOfAbility,
    eventsFor,
    locationsFor,
  };
}
