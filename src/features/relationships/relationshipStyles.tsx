import type { RelationshipType } from "../../data/types";

export interface RelStyle {
  label: string;
  /** Plural label for grouping. */
  group: string;
  color: string;
  dash?: string;
  width: number;
  /** Text glyph so the type never depends on color alone. */
  glyph: string;
  description: string;
}

export const REL_STYLES: Record<RelationshipType, RelStyle> = {
  family: { label: "Family", group: "Family", color: "#C6A66B", width: 3, glyph: "≡", description: "Blood or parental ties" },
  ally: { label: "Ally", group: "Allies", color: "#A9C5DB", width: 2.2, glyph: "+", description: "Fight on the same side" },
  enemy: { label: "Enemy", group: "Enemies", color: "#D98B7A", dash: "7 5", width: 2.2, glyph: "×", description: "Direct opponents" },
  associated_with: {
    label: "Associated",
    group: "Associations",
    color: "#A99AD6",
    dash: "2 5",
    width: 1.8,
    glyph: "~",
    description: "Service, control or other links",
  },
  uses: { label: "Uses", group: "Abilities", color: "#C6A66B", width: 1.5, glyph: "◆", description: "Ability user" },
  participates_in: { label: "Participates", group: "Events", color: "#9AA3B8", width: 1.5, glyph: "•", description: "Takes part in an event" },
};

/** Small inline sample of the line style, for legends and lists. */
export function RelSwatch({ type, width = 28 }: { type: RelationshipType; width?: number }) {
  const s = REL_STYLES[type];
  return (
    <svg width={width} height="10" viewBox={`0 0 ${width} 10`} aria-hidden="true" className="shrink-0">
      {type === "family" ? (
        <>
          <line x1="1" y1="3" x2={width - 1} y2="3" stroke={s.color} strokeWidth="1.6" />
          <line x1="1" y1="7" x2={width - 1} y2="7" stroke={s.color} strokeWidth="1.6" />
        </>
      ) : (
        <line x1="1" y1="5" x2={width - 1} y2="5" stroke={s.color} strokeWidth={s.width} strokeDasharray={s.dash} strokeLinecap="round" />
      )}
    </svg>
  );
}
