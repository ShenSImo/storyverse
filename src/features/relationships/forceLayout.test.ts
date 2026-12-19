import { describe, expect, it } from "vitest";
import { forceLayout } from "./forceLayout";

const EPS = 1e-6;
const nodes = ["a", "b", "c", "d", "e", "f"];
const edges = [
  { source: "a", target: "b" },
  { source: "b", target: "c" },
  { source: "c", target: "a" },
  { source: "d", target: "e" },
  { source: "e", target: "f" },
];

describe("forceLayout", () => {
  it("is deterministic", () => {
    const a = forceLayout(nodes, edges, { width: 1000, height: 680 });
    const b = forceLayout(nodes, edges, { width: 1000, height: 680 });
    expect([...a.entries()]).toEqual([...b.entries()]);
  });

  it("keeps every node inside the padded frame, with no overlaps", () => {
    const pos = forceLayout(nodes, edges, { width: 1000, height: 680, padding: 70 });
    const pts = [...pos.values()];
    expect(pts).toHaveLength(nodes.length);
    for (const p of pts) {
      expect(p.x).toBeGreaterThanOrEqual(70 - EPS);
      expect(p.x).toBeLessThanOrEqual(930 + EPS);
      expect(p.y).toBeGreaterThanOrEqual(70 - EPS);
      expect(p.y).toBeLessThanOrEqual(610 + EPS);
    }
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++) expect(Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)).toBeGreaterThan(40);
  });

  it("handles an empty graph", () => {
    expect(forceLayout([], [], { width: 100, height: 100 }).size).toBe(0);
  });
});
