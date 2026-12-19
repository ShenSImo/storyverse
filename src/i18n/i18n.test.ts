import { describe, expect, it } from "vitest";
import { en } from "./strings/en";
import { zh } from "./strings/zh";
import { translate, type StringKey } from ".";

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe("string dictionaries", () => {
  const keys = Object.keys(en) as StringKey[];

  it("Chinese has every English key, and no extras", () => {
    expect(Object.keys(zh).sort()).toEqual([...keys].sort());
  });

  it("no translation is empty", () => {
    for (const k of keys) {
      for (const dict of [en, zh] as const) {
        const v = dict[k];
        expect(typeof v === "function" || v.trim().length > 0, `${k} is empty`).toBe(true);
      }
    }
  });

  it("both languages use the same {placeholders}", () => {
    for (const k of keys) {
      const a = en[k];
      const b = zh[k];
      expect(typeof a, `${k} kind differs`).toBe(typeof b);
      if (typeof a === "string" && typeof b === "string") expect(placeholders(b), k).toEqual(placeholders(a));
    }
  });
});

describe("translate", () => {
  it("interpolates variables", () => {
    expect(translate("en", "explorer.showing", { n: 3, total: 15 })).toBe("Showing 3 of 15");
    expect(translate("zh", "explorer.showing", { n: 3, total: 15 })).toContain("15");
  });

  it("runs function entries", () => {
    expect(translate("en", "map.marker", { name: "Cairo", region: "Egypt", order: 7, n: 1 })).toBe("Cairo, Egypt, stop 7. 1 event.");
    expect(translate("en", "map.marker", { name: "Cairo", region: "Egypt", n: 2 })).toBe("Cairo, Egypt. 2 events.");
  });
});
