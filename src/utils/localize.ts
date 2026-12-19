import type { Locale, UniverseData } from "../data/types";

export const relationshipKey = (r: { sourceId: string; targetId: string; type: string }) => `${r.sourceId}>${r.targetId}>${r.type}`;

/**
 * Apply a universe's translation overlay for `locale`. Untranslated fields keep the base text,
 * and translated records remember their original name in `altName` (shown and searchable).
 */
export function localizeUniverse(data: UniverseData, locale: Locale): UniverseData {
  const tr = data.translations?.[locale];
  if (!tr) return data;

  const entity = <T extends UniverseData["characters"][number]>(e: T): T => {
    const p = tr.entities?.[e.id];
    if (!p) return e;
    return {
      ...e,
      ...p,
      metadata: { ...e.metadata, ...p.metadata },
      altName: p.name && p.name !== e.name ? e.name : undefined,
    };
  };

  return {
    ...data,
    universe: {
      ...data.universe,
      ...tr.universe,
      vocabulary: { ...data.universe.vocabulary, ...tr.universe?.vocabulary },
    },
    characters: data.characters.map(entity),
    abilities: data.abilities.map(entity),
    organizations: data.organizations.map(entity),
    locations: data.locations.map((l) => {
      const p = tr.locations?.[l.id];
      return p ? { ...l, ...p, altName: p.name && p.name !== l.name ? l.name : undefined } : l;
    }),
    events: data.events.map((e) => ({ ...e, ...tr.events?.[e.id] })),
    relationships: data.relationships.map((r) => ({ ...r, ...tr.relationships?.[relationshipKey(r)] })),
    map: {
      ...data.map,
      title: tr.map?.title ?? data.map.title,
      caption: tr.map?.caption ?? data.map.caption,
      labels: data.map.labels.map((l) => ({ ...l, text: tr.map?.labels?.[l.text] ?? l.text })),
    },
    characterFacet: { ...data.characterFacet, label: tr.facets?.character ?? data.characterFacet.label },
    abilityFacet: { ...data.abilityFacet, label: tr.facets?.ability ?? data.abilityFacet.label },
  };
}
