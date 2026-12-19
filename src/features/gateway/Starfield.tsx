import { useMemo } from "react";

/** Deterministic star field + faint constellation lines (original decorative art). */
export function Starfield() {
  const stars = useMemo(() => {
    let seed = 7;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    return Array.from({ length: 140 }, () => ({ x: rnd() * 1440, y: rnd() * 900, r: rnd() * 1.2 + 0.2, o: rnd() * 0.6 + 0.15 }));
  }, []);

  const constellation = [
    [1040, 120],
    [1120, 180],
    [1210, 150],
    [1290, 230],
    [1250, 320],
    [1340, 360],
  ];

  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#A9C5DB" opacity={s.o} />
      ))}
      <polyline points={constellation.map((p) => p.join(",")).join(" ")} fill="none" stroke="#C6A66B" strokeOpacity="0.25" strokeWidth="1" />
      {constellation.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.4" fill="#C6A66B" opacity="0.7" />
      ))}
    </svg>
  );
}
