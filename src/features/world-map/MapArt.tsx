import { memo } from "react";
import type { Location, MapDefinition } from "../../data/types";

/** Builds the narrative route path through the map's ordered locations. */
export function routePath(map: MapDefinition, locations: Map<string, Location>): string {
  const pts = map.route.map((id) => locations.get(id)).filter(Boolean) as Location[];
  if (pts.length < 2) return "";
  let d = `M${pts[0].mapPosition.x},${pts[0].mapPosition.y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const via = map.routeVia?.[`${a.id}>${b.id}`];
    d += via ? ` Q${via.x},${via.y} ${b.mapPosition.x},${b.mapPosition.y}` : ` L${b.mapPosition.x},${b.mapPosition.y}`;
  }
  return d;
}

/**
 * Static illustrated layer of the world map (pure SVG, no interaction).
 * Everything is drawn from the universe's MapDefinition.
 */
export const MapArt = memo(function MapArt({
  map,
  route,
  accent,
}: {
  map: MapDefinition;
  route: string;
  accent: string;
}) {
  const { width: W, height: H } = map;
  const landShapes = [...map.land, ...map.islands];

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 block" aria-hidden="true">
      <defs>
        <radialGradient id="ocean" cx="55%" cy="45%" r="75%">
          <stop offset="0" stopColor="#16203d" />
          <stop offset="1" stopColor="#0a0e1c" />
        </radialGradient>
        <linearGradient id="land" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#4a3f6c" />
          <stop offset="0.55" stopColor="#372e55" />
          <stop offset="1" stopColor="#2a2343" />
        </linearGradient>
        <pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="14" stroke="#C6A66B" strokeOpacity="0.05" strokeWidth="1.4" />
        </pattern>
        <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
          <path d="M100 0H0V100" fill="none" stroke="#A9C5DB" strokeOpacity="0.06" />
        </pattern>
        <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
          <stop offset="0.6" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#05060d" stopOpacity="0.65" />
        </radialGradient>
        <clipPath id="frame">
          <rect width={W} height={H} rx="28" />
        </clipPath>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>

      <g clipPath="url(#frame)">
        <rect width={W} height={H} fill="url(#ocean)" />
        <rect width={W} height={H} fill="url(#grid)" />

        {/* coastal halos */}
        {landShapes.map((d, i) => (
          <g key={`halo-${i}`} fill="none" stroke="#A9C5DB" strokeLinejoin="round">
            <path d={d} strokeWidth="46" strokeOpacity="0.025" />
            <path d={d} strokeWidth="26" strokeOpacity="0.04" />
            <path d={d} strokeWidth="10" strokeOpacity="0.06" />
          </g>
        ))}

        {/* extruded edge for the 2.5D slab look */}
        {landShapes.map((d, i) => (
          <path key={`edge-${i}`} d={d} transform="translate(0 10)" fill="#0a0c18" />
        ))}
        {landShapes.map((d, i) => (
          <path key={`land-${i}`} d={d} fill="url(#land)" stroke="#C6A66B" strokeOpacity="0.28" strokeWidth="1.2" strokeLinejoin="round" />
        ))}
        {landShapes.map((d, i) => (
          <path key={`hatch-${i}`} d={d} fill="url(#hatch)" />
        ))}

        {/* inland seas cut back into the land */}
        {map.water.map((d, i) => (
          <g key={`water-${i}`}>
            <path d={d} fill="#121a33" stroke="#C6A66B" strokeOpacity="0.28" strokeWidth="1.2" strokeLinejoin="round" />
            <path d={d} fill="none" stroke="#A9C5DB" strokeOpacity="0.08" strokeWidth="8" strokeLinejoin="round" />
          </g>
        ))}

        {/* terrain */}
        {map.dunes.map((p, i) => (
          <g key={`dune-${i}`} stroke="#C6A66B" strokeOpacity="0.22" fill="none" strokeLinecap="round">
            <path d={`M${p.x - 26},${p.y} q13,-10 26,0 t26,0`} />
            <path d={`M${p.x - 14},${p.y + 12} q10,-8 20,0 t20,0`} />
          </g>
        ))}
        {map.mountains.map((m, i) => (
          <g key={`mtn-${i}`}>
            <path d={`M${m.x - m.size},${m.y + m.size * 0.6} L${m.x},${m.y - m.size * 0.7} L${m.x + m.size},${m.y + m.size * 0.6} Z`} fill="#1b1730" />
            <path d={`M${m.x},${m.y - m.size * 0.7} L${m.x + m.size},${m.y + m.size * 0.6} L${m.x + m.size * 0.15},${m.y + m.size * 0.6} Z`} fill="#3c3459" />
            <path d={`M${m.x - m.size * 0.28},${m.y - m.size * 0.3} L${m.x},${m.y - m.size * 0.7} L${m.x + m.size * 0.28},${m.y - m.size * 0.3}`} fill="none" stroke="#ECE8DF" strokeOpacity="0.35" />
          </g>
        ))}

        {/* labels */}
        {map.labels.map((l) =>
          l.kind === "sea" ? (
            <text key={l.text} x={l.x} y={l.y} textAnchor="middle" fill="#A9C5DB" fillOpacity="0.42" fontFamily="Fraunces Variable, Songti SC, Noto Serif SC, Georgia, serif" fontStyle="italic" fontSize="22">
              {l.text}
            </text>
          ) : (
            <text key={l.text} x={l.x} y={l.y} textAnchor="middle" fill="#C6A66B" fillOpacity="0.28" fontFamily="Inter Variable, PingFang SC, Noto Sans SC, sans-serif" fontSize="17" fontWeight="600" letterSpacing="9">
              {l.text}
            </text>
          ),
        )}

        {/* narrative route */}
        {route && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={route} stroke={accent} strokeOpacity="0.18" strokeWidth="14" filter="url(#soft)" />
            <path d={route} stroke="#0a0c18" strokeOpacity="0.7" strokeWidth="6" transform="translate(0 4)" />
            <path d={route} stroke={accent} strokeOpacity="0.85" strokeWidth="2.6" strokeDasharray="10 14" className="route-flow" />
          </g>
        )}

        {/* compass */}
        <g transform="translate(96 806)" opacity="0.75">
          <circle r="44" fill="none" stroke="#C6A66B" strokeOpacity="0.35" />
          <circle r="34" fill="none" stroke="#C6A66B" strokeOpacity="0.15" strokeDasharray="2 5" />
          <path d="M0,-40 L7,0 L0,40 L-7,0 Z" fill="#C6A66B" fillOpacity="0.55" />
          <path d="M-40,0 L0,6 L40,0 L0,-6 Z" fill="#A9C5DB" fillOpacity="0.3" />
          <text y="-50" textAnchor="middle" fill="#C6A66B" fontSize="14" fontFamily="Fraunces Variable, serif">
            N
          </text>
        </g>

        <rect width={W} height={H} fill="url(#vignette)" />
      </g>
      <rect x="1" y="1" width={W - 2} height={H - 2} rx="27" fill="none" stroke="#C6A66B" strokeOpacity="0.35" strokeWidth="2" />
      <rect x="14" y="14" width={W - 28} height={H - 28} rx="20" fill="none" stroke="#C6A66B" strokeOpacity="0.12" />
    </svg>
  );
});
