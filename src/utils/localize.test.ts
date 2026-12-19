import { describe, expect, it } from "vitest";
import data from "../data/universes/jojo-part-3";
import { localizeUniverse } from "./localize";
import { buildUniverseIndex } from "./universeIndex";

describe("localizeUniverse", () => {
  it("returns the base data unchanged for English", () => {
    expect(localizeUniverse(data, "en")).toBe(data);
  });

  const zh = localizeUniverse(data, "zh");

  it("translates names and keeps the original as altName", () => {
    const jotaro = zh.characters.find((c) => c.id === "jotaro-kujo")!;
    expect(jotaro.name).toBe("空条承太郎");
    expect(jotaro.altName).toBe("Jotaro Kujo");
    const cairo = zh.locations.find((l) => l.id === "cairo")!;
    expect(cairo.name).toBe("开罗");
    expect(cairo.altName).toBe("Cairo");
  });

  it("does not mutate the base data", () => {
    expect(data.characters.find((c) => c.id === "jotaro-kujo")!.name).toBe("Jotaro Kujo");
    expect(data.characters.some((c) => c.altName)).toBe(false);
  });

  it("keeps ids, links and counts identical", () => {
    expect(zh.characters.map((c) => c.id)).toEqual(data.characters.map((c) => c.id));
    expect(zh.relationships.map((r) => [r.sourceId, r.targetId, r.type])).toEqual(data.relationships.map((r) => [r.sourceId, r.targetId, r.type]));
    expect(zh.events.map((e) => e.sequence)).toEqual(data.events.map((e) => e.sequence));
    expect(zh.map.route).toEqual(data.map.route);
  });

  it("translates vocabulary, facets and map text", () => {
    expect(zh.universe.vocabulary.ability).toBe("替身");
    expect(zh.characterFacet.label).toBe("阵营");
    expect(zh.characterFacet.key).toBe(data.characterFacet.key);
    expect(zh.map.title).toBe("西行之旅");
  });

  it("feeds the index so selectors return translated records", () => {
    const index = buildUniverseIndex(zh);
    expect(index.abilityOf("jotaro-kujo")?.name).toBe("白金之星");
    expect(index.userOfAbility("star-platinum")?.name).toBe("空条承太郎");
  });
});
