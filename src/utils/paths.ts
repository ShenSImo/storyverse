import type { Entity, EntityType } from "../data/types";

/** Central route builder: components never hand-write universe URLs. */
export const paths = {
  gateway: () => "/",
  universe: (slug: string) => `/universe/${slug}`,
  map: (slug: string, locationId?: string) =>
    `/universe/${slug}${locationId ? `?loc=${encodeURIComponent(locationId)}` : ""}`,
  characters: (slug: string, id?: string) => `/universe/${slug}/characters${id ? `/${id}` : ""}`,
  relationships: (slug: string, focusId?: string) =>
    `/universe/${slug}/relationships${focusId ? `?focus=${encodeURIComponent(focusId)}` : ""}`,
  abilities: (slug: string, id?: string) => `/universe/${slug}/abilities${id ? `/${id}` : ""}`,
  timeline: (slug: string, eventId?: string) => `/universe/${slug}/timeline${eventId ? `/${eventId}` : ""}`,
};

export function entityPath(slug: string, entity: Pick<Entity, "id" | "type">): string {
  const byType: Record<EntityType, (s: string, id: string) => string> = {
    character: paths.characters,
    stand: paths.abilities,
    location: paths.map,
    organization: paths.characters,
    concept: paths.characters,
  };
  return byType[entity.type](slug, entity.id);
}
