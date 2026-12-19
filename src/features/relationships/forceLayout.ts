export interface Point {
  x: number;
  y: number;
}

/**
 * Deterministic Fruchterman–Reingold layout. Small graphs only (tens of nodes),
 * computed once per dataset so node positions stay stable while filters change.
 */
export function forceLayout(
  nodeIds: string[],
  edges: { source: string; target: string }[],
  {
    width,
    height,
    padding = 70,
    iterations = 500,
    groups,
  }: { width: number; height: number; padding?: number; iterations?: number; groups?: Map<string, string> },
): Map<string, Point> {
  const n = nodeIds.length;
  const pos = new Map<string, Point>();
  if (n === 0) return pos;

  const area = width * height;
  const k = Math.sqrt(area / n) * 1.15;
  // Optional clustering: each group gets an anchor spread across the frame.
  const groupNames = groups ? [...new Set(nodeIds.map((id) => groups.get(id) ?? ""))] : [];
  const anchors = new Map<string, Point>(
    groupNames.map((g, i) => {
      const a = Math.PI + (groupNames.length > 1 ? (i / (groupNames.length - 1)) * Math.PI : 0) * 1;
      return [g, { x: width / 2 + Math.cos(a) * width * 0.32, y: height / 2 - Math.sin(a) * height * 0.28 }];
    }),
  );
  nodeIds.forEach((id, i) => {
    const anchor = anchors.get(groups?.get(id) ?? "");
    const a = (i / n) * Math.PI * 2;
    pos.set(
      id,
      anchor
        ? { x: anchor.x + Math.cos(a) * 60, y: anchor.y + Math.sin(a) * 60 }
        : { x: width / 2 + Math.cos(a) * width * 0.3, y: height / 2 + Math.sin(a) * height * 0.3 },
    );
  });

  let temp = width / 8;
  const cool = temp / (iterations + 1);
  const ids = nodeIds;

  for (let it = 0; it < iterations; it++) {
    const disp = new Map<string, Point>(ids.map((id) => [id, { x: 0, y: 0 }]));
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const a = pos.get(ids[i])!;
        const b = pos.get(ids[j])!;
        let dx = a.x - b.x;
        let dy = a.y - b.y;
        let d = Math.hypot(dx, dy);
        if (d < 0.01) {
          dx = 0.01 * (i - j);
          dy = 0.01;
          d = 0.02;
        }
        const f = (k * k) / d;
        const da = disp.get(ids[i])!;
        const db = disp.get(ids[j])!;
        da.x += (dx / d) * f;
        da.y += (dy / d) * f;
        db.x -= (dx / d) * f;
        db.y -= (dy / d) * f;
      }
    }
    for (const e of edges) {
      const a = pos.get(e.source);
      const b = pos.get(e.target);
      if (!a || !b) continue;
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const d = Math.max(Math.hypot(dx, dy), 0.01);
      const f = (d * d) / k;
      const da = disp.get(e.source)!;
      const db = disp.get(e.target)!;
      da.x -= (dx / d) * f;
      da.y -= (dy / d) * f;
      db.x += (dx / d) * f;
      db.y += (dy / d) * f;
    }
    for (const id of ids) {
      const p = pos.get(id)!;
      const d = disp.get(id)!;
      // gentle gravity toward the centre keeps loose nodes on screen
      d.x += (width / 2 - p.x) * 0.0006 * k;
      d.y += (height / 2 - p.y) * 0.0006 * k;
      const anchor = anchors.get(groups?.get(id) ?? "");
      if (anchor) {
        d.x += (anchor.x - p.x) * 0.004 * k;
        d.y += (anchor.y - p.y) * 0.004 * k;
      }
      const len = Math.max(Math.hypot(d.x, d.y), 0.01);
      p.x += (d.x / len) * Math.min(len, temp);
      p.y += (d.y / len) * Math.min(len, temp);
    }
    temp = Math.max(temp - cool, 0.5);
  }

  // Normalise into the frame.
  const xs = [...pos.values()].map((p) => p.x);
  const ys = [...pos.values()].map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const sx = (width - padding * 2) / Math.max(maxX - minX, 1);
  const sy = (height - padding * 2) / Math.max(maxY - minY, 1);
  for (const p of pos.values()) {
    p.x = padding + (p.x - minX) * sx;
    p.y = padding + (p.y - minY) * sy;
  }
  return pos;
}
