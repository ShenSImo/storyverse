import { describe, expect, it } from "vitest";
import data from ".";
import { relationshipKey } from "../../../utils/localize";

const entities = [...data.characters, ...data.abilities, ...data.organizations];
const entityIds = new Set(entities.map((e) => e.id));
const locationIds = new Set(data.locations.map((l) => l.id));
const eventIds = new Set(data.events.map((e) => e.id));

describe("JoJo Part 3 dataset integrity", () => {
  it("ids are unique across each collection", () => {
    for (const list of [entities, data.locations, data.events, data.relationships]) {
      const ids = list.map((x) => x.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("relationships point at real entities", () => {
    for (const r of data.relationships) {
      expect(entityIds.has(r.sourceId), `${r.id} source ${r.sourceId}`).toBe(true);
      expect(entityIds.has(r.targetId), `${r.id} target ${r.targetId}`).toBe(true);
      expect(r.evidenceNote.length, `${r.id} has no evidence note`).toBeGreaterThan(0);
    }
  });

  it("events reference real places and participants, with unique sequence numbers", () => {
    for (const e of data.events) {
      if (e.locationId) expect(locationIds.has(e.locationId), e.id).toBe(true);
      for (const p of e.participantIds) expect(entityIds.has(p), `${e.id} → ${p}`).toBe(true);
    }
    const seq = data.events.map((e) => e.sequence);
    expect(new Set(seq).size).toBe(seq.length);
  });

  it("locations reference real entities and events", () => {
    for (const l of data.locations) {
      for (const id of l.relatedEntityIds) expect(entityIds.has(id), `${l.id} → ${id}`).toBe(true);
      for (const id of l.relatedEventIds) expect(eventIds.has(id), `${l.id} → ${id}`).toBe(true);
    }
  });

  it("the map route only visits known locations", () => {
    for (const id of data.map.route) expect(locationIds.has(id), id).toBe(true);
  });

  it("every Stand has exactly one user", () => {
    for (const a of data.abilities) {
      const users = data.relationships.filter((r) => r.type === "uses" && r.targetId === a.id);
      expect(users.length, a.id).toBe(1);
    }
  });

  it("contains no numeric power ratings", () => {
    for (const e of entities) {
      for (const [k, v] of Object.entries(e.metadata ?? {})) expect(typeof v, `${e.id}.${k}`).not.toBe("number");
    }
  });
});

describe("Chinese translation overlay", () => {
  const zh = data.translations!.zh!;

  it("translates every entity, location and event", () => {
    for (const e of entities) expect(zh.entities?.[e.id]?.name, e.id).toBeTruthy();
    for (const l of data.locations) expect(zh.locations?.[l.id]?.name, l.id).toBeTruthy();
    for (const e of data.events) expect(zh.events?.[e.id]?.title, e.id).toBeTruthy();
  });

  it("translates every labelled relationship", () => {
    for (const r of data.relationships.filter((r) => r.type !== "uses")) {
      expect(zh.relationships?.[relationshipKey(r)]?.label, relationshipKey(r)).toBeTruthy();
    }
  });

  it("only refers to records that exist", () => {
    const relKeys = new Set(data.relationships.map(relationshipKey));
    for (const id of Object.keys(zh.entities ?? {})) expect(entityIds.has(id), id).toBe(true);
    for (const id of Object.keys(zh.locations ?? {})) expect(locationIds.has(id), id).toBe(true);
    for (const id of Object.keys(zh.events ?? {})) expect(eventIds.has(id), id).toBe(true);
    for (const key of Object.keys(zh.relationships ?? {})) expect(relKeys.has(key), key).toBe(true);
  });

  it("translates every map label", () => {
    for (const l of data.map.labels) expect(zh.map?.labels?.[l.text], l.text).toBeTruthy();
  });

  it("translates the metadata keys it overrides, keeping the same keys", () => {
    for (const e of entities) {
      const patch = zh.entities?.[e.id]?.metadata;
      if (!patch) continue;
      for (const k of Object.keys(patch)) expect(Object.keys(e.metadata ?? {}), `${e.id}.${k}`).toContain(k);
    }
  });
});
