import { useMemo, useState, type KeyboardEvent } from "react";
import type { Entity, Relationship } from "../../data/types";
import type { GraphRelationshipType } from "../../state/explorerStore";
import type { Point } from "./forceLayout";
import { REL_STYLES } from "./relationshipStyles";
import { useT } from "../../i18n";
import { monogram } from "../../components/shared/EntityGlyph";

const W = 1000;
const H = 680;
const NODE_COLORS = ["#A9C5DB", "#D98B7A", "#C6A66B", "#A99AD6", "#8FC1B5"];

interface Props {
  nodes: Entity[];
  edges: Relationship[];
  positions: Map<string, Point>;
  activeTypes: Record<GraphRelationshipType, boolean>;
  selectedId: string | null;
  onSelect: (id: string) => void;
  groupKey: string;
  groupValues: string[];
}

/** Approximate rendered width of a label at 11px (CJK glyphs are roughly square). */
const labelWidth = (text: string) => [...text].reduce((w, ch) => w + (/[\u2E80-\uFFEF]/.test(ch) ? 11 : 6.4), 0) + 14;

export function RelationshipGraph({ nodes, edges, positions, activeTypes, selectedId, onSelect, groupKey, groupValues }: Props) {
  const t = useT();
  const [hoverId, setHoverId] = useState<string | null>(null);
  const focusId = hoverId ?? selectedId;

  const visibleEdges = useMemo(() => edges.filter((e) => activeTypes[e.type as GraphRelationshipType]), [edges, activeTypes]);

  // Offset parallel edges between the same pair so both stay visible.
  const edgeGeometry = useMemo(() => {
    const pairCount = new Map<string, number>();
    const pairIndex = new Map<string, number>();
    for (const e of visibleEdges) {
      const key = [e.sourceId, e.targetId].sort().join("|");
      pairCount.set(key, (pairCount.get(key) ?? 0) + 1);
    }
    return visibleEdges.map((e) => {
      const a = positions.get(e.sourceId)!;
      const b = positions.get(e.targetId)!;
      const key = [e.sourceId, e.targetId].sort().join("|");
      const idx = pairIndex.get(key) ?? 0;
      pairIndex.set(key, idx + 1);
      const count = pairCount.get(key)!;
      const offset = count > 1 ? (idx - (count - 1) / 2) * 34 : 0;
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const nx = -(b.y - a.y) / len;
      const ny = (b.x - a.x) / len;
      const sign = e.sourceId < e.targetId ? 1 : -1;
      const cx = mx + nx * offset * sign;
      const cy = my + ny * offset * sign;
      return { e, a, b, c: { x: cx, y: cy }, d: `M${a.x},${a.y} Q${cx},${cy} ${b.x},${b.y}` };
    });
  }, [visibleEdges, positions]);

  const neighbors = useMemo(() => {
    const set = new Set<string>();
    if (!focusId) return set;
    for (const e of visibleEdges) {
      if (e.sourceId === focusId) set.add(e.targetId);
      if (e.targetId === focusId) set.add(e.sourceId);
    }
    return set;
  }, [visibleEdges, focusId]);

  const connected = useMemo(() => new Set(visibleEdges.flatMap((e) => [e.sourceId, e.targetId])), [visibleEdges]);

  const onKey = (e: KeyboardEvent, id: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(id);
    }
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="group" aria-label={t("rel.graphAria")}>
      <defs>
        <radialGradient id="node-fill" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#3a2f57" />
          <stop offset="1" stopColor="#161a2d" />
        </radialGradient>
        <filter id="node-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* faint orbit rings for depth */}
      <g fill="none" stroke="#A9C5DB" strokeOpacity="0.05" aria-hidden="true">
        <circle cx={W / 2} cy={H / 2} r="160" />
        <circle cx={W / 2} cy={H / 2} r="300" strokeDasharray="2 8" />
        <circle cx={W / 2} cy={H / 2} r="440" />
      </g>

      <g aria-hidden="true">
        {edgeGeometry.map(({ e, d }) => {
          const s = REL_STYLES[e.type];
          const involved = focusId && (e.sourceId === focusId || e.targetId === focusId);
          const dim = focusId && !involved;
          return (
            <g key={e.id} opacity={dim ? 0.12 : involved ? 1 : 0.55} style={{ transition: "opacity 250ms" }}>
              {e.type === "family" ? (
                <>
                  <path d={d} fill="none" stroke={s.color} strokeWidth={involved ? 6.5 : 5} strokeLinecap="round" />
                  <path d={d} fill="none" stroke="#101322" strokeWidth={involved ? 2.5 : 2} strokeLinecap="round" />
                </>
              ) : (
                <path d={d} fill="none" stroke={s.color} strokeWidth={involved ? s.width + 1 : s.width} strokeDasharray={s.dash} strokeLinecap="round" />
              )}
            </g>
          );
        })}
      </g>

      {/* Edge labels for the focused node */}
      {focusId && (
        <g aria-hidden="true" className="animate-fade-in">
          {edgeGeometry
            .filter(({ e }) => e.sourceId === focusId || e.targetId === focusId)
            .map(({ e, a, b, c }) => {
              const s = REL_STYLES[e.type];
              // Sit the label nearer the *other* node so labels fan out instead of piling up on the focus.
              const t = e.sourceId === focusId ? 0.62 : 0.38;
              const lx = (1 - t) ** 2 * a.x + 2 * (1 - t) * t * c.x + t ** 2 * b.x;
              const ly = (1 - t) ** 2 * a.y + 2 * (1 - t) * t * c.y + t ** 2 * b.y;
              const text = `${s.glyph} ${e.label}`;
              const w = labelWidth(text);
              return (
                <g key={`l-${e.id}`} transform={`translate(${lx} ${ly})`}>
                  <rect x={-w / 2} y={-10} width={w} height={20} rx={10} fill="#101322" stroke={s.color} strokeOpacity="0.6" />
                  <text textAnchor="middle" dominantBaseline="central" fontSize="11" fill={s.color} fontFamily="Inter Variable, PingFang SC, Noto Sans SC, sans-serif">
                    {text}
                  </text>
                </g>
              );
            })}
        </g>
      )}

      {nodes.map((n) => {
        const p = positions.get(n.id)!;
        const selected = n.id === selectedId;
        const isFocus = n.id === focusId;
        const related = neighbors.has(n.id);
        const dim = (focusId && !isFocus && !related) || !connected.has(n.id);
        const group = String(n.metadata?.[groupKey] ?? "");
        const ring = NODE_COLORS[Math.max(groupValues.indexOf(group), 0) % NODE_COLORS.length];
        const r = selected ? 30 : 24;
        return (
          <g
            key={n.id}
            transform={`translate(${p.x} ${p.y})`}
            role="button"
            tabIndex={0}
            aria-pressed={selected}
            aria-label={`${n.name}${group ? `, ${group}` : ""}`}
            onClick={() => onSelect(n.id)}
            onKeyDown={(e) => onKey(e, n.id)}
            onMouseEnter={() => setHoverId(n.id)}
            onMouseLeave={() => setHoverId(null)}
            onFocus={() => setHoverId(n.id)}
            onBlur={() => setHoverId(null)}
            className="cursor-pointer outline-none [&:focus-visible>.focus-ring]:opacity-100"
            opacity={dim ? 0.3 : 1}
            style={{ transition: "opacity 250ms" }}
          >
            {selected && <circle r={44} fill="#C6A66B" opacity="0.25" filter="url(#node-glow)" />}
            <circle className="focus-ring" r={r + 9} fill="none" stroke="#C6A66B" strokeWidth="2" strokeDasharray="3 4" opacity="0" />
            <circle r={r} fill="url(#node-fill)" stroke={selected ? "#C6A66B" : ring} strokeWidth={selected ? 3 : 1.8} style={{ transition: "r 250ms" }} />
            <text textAnchor="middle" dominantBaseline="central" fontSize={selected ? 15 : 13} fontWeight="600" fill="#ECE8DF" fontFamily="Fraunces Variable, serif">
              {monogram(n.altName ?? n.name)}
            </text>
            <text
              y={r + 17}
              textAnchor="middle"
              fontSize="13"
              fontWeight={selected || isFocus ? 600 : 500}
              fill={selected ? "#E2CC9C" : "#ECE8DF"}
              fontFamily="Inter Variable, PingFang SC, Noto Sans SC, sans-serif"
              paintOrder="stroke"
              stroke="#0b0d18"
              strokeWidth="4"
              strokeLinejoin="round"
            >
              {n.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export { NODE_COLORS };
