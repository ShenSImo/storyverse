import type { EntityType } from "../../data/types";
import { useT } from "../../i18n";

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Latin initials ("Jotaro Kujo" → "JK"); falls back to the first character for other scripts. */
export function monogram(name: string) {
  const parts = name.replace(/[^A-Za-z .]/g, "").split(/[\s.]+/).filter(Boolean);
  if (parts.length === 0) return name.slice(0, 1);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const HUES = ["#C6A66B", "#A9C5DB", "#A99AD6", "#D98B7A", "#8FC1B5", "#D7B8E0"];

/**
 * An original, generated emblem used where a portrait would appear.
 * Deterministic per id; shape language differs for characters and abilities.
 */
export function EntityGlyph({
  id,
  name,
  latinName,
  type,
  size = 64,
  showPlaceholderNote = false,
  className = "",
}: {
  id: string;
  name: string;
  /** Original (Latin-script) name used for the monogram when `name` is translated. */
  latinName?: string;
  type: EntityType;
  size?: number;
  showPlaceholderNote?: boolean;
  className?: string;
}) {
  const t = useT();
  const h = hash(id);
  const hue = HUES[h % HUES.length];
  const rot = (h >> 4) % 360;
  const sides = type === "stand" ? 3 + ((h >> 8) % 4) : 0;
  const rings = 1 + ((h >> 12) % 3);
  const gid = `g-${id}`;

  const poly = (r: number, n: number, offset = 0) =>
    Array.from({ length: n }, (_, i) => {
      const a = ((Math.PI * 2) / n) * i + offset;
      return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`;
    }).join(" ");

  return (
    <div className={`relative shrink-0 ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={t(type === "character" ? "glyph.ariaPortrait" : "glyph.aria", { name })}>
        <defs>
          <radialGradient id={gid} cx="35%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#3a2f57" />
            <stop offset="100%" stopColor="#141829" />
          </radialGradient>
        </defs>
        {type === "stand" ? (
          <polygon points={poly(48, 6, Math.PI / 6)} fill={`url(#${gid})`} stroke={hue} strokeOpacity={0.55} strokeWidth={1.2} />
        ) : (
          <circle cx="50" cy="50" r="48" fill={`url(#${gid})`} stroke={hue} strokeOpacity={0.5} strokeWidth={1.2} />
        )}
        <g transform={`rotate(${rot} 50 50)`} opacity={0.75}>
          {Array.from({ length: rings }, (_, i) => (
            <circle key={i} cx="50" cy="50" r={20 + i * 8} fill="none" stroke={hue} strokeOpacity={0.18 + i * 0.06} strokeDasharray={i % 2 ? "2 4" : undefined} />
          ))}
          {sides > 0 ? (
            <polygon points={poly(30, sides)} fill="none" stroke={hue} strokeOpacity={0.6} strokeWidth={1.4} />
          ) : (
            <path d="M50 14 L56 44 L86 50 L56 56 L50 86 L44 56 L14 50 L44 44 Z" fill={hue} fillOpacity={0.08} stroke={hue} strokeOpacity={0.35} />
          )}
        </g>
        <text
          x="50"
          y="50"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="Fraunces Variable, Songti SC, Noto Serif SC, Georgia, serif"
          fontSize={type === "stand" ? 22 : 26}
          fontWeight={600}
          fill="#ECE8DF"
        >
          {monogram(latinName ?? name)}
        </text>
      </svg>
      {showPlaceholderNote && (
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-line bg-midnight/90 px-2 py-0.5 text-[9px] tracking-wider whitespace-nowrap text-faint uppercase">
          {t("glyph.placeholder")}
        </span>
      )}
    </div>
  );
}
