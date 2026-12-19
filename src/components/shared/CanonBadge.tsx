import type { CanonStatus } from "../../data/types";

const COPY: Record<CanonStatus, { label: string; title: string; className: string; mark: string }> = {
  canon: {
    label: "Canon",
    title: "Stated in the source work",
    className: "border-gold/50 text-gold-soft bg-gold/10",
    mark: "◆",
  },
  derived: {
    label: "Derived",
    title: "A summary or simplification of canon material",
    className: "border-ice/45 text-ice bg-ice/8",
    mark: "◇",
  },
  illustrative: {
    label: "Illustrative",
    title: "Sample data for this demo — not a verified fact",
    className: "border-assoc/60 border-dashed text-assoc bg-assoc/10",
    mark: "○",
  },
};

/** Evidence status pill. Uses a glyph + text, never color alone. */
export function CanonBadge({ status, compact = false }: { status: CanonStatus; compact?: boolean }) {
  const c = COPY[status];
  return (
    <span
      title={c.title}
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold tracking-wide uppercase ${c.className}`}
    >
      <span aria-hidden="true">{c.mark}</span>
      {compact ? <span className="sr-only">{c.label}</span> : c.label}
    </span>
  );
}

export function CanonLegend() {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
      {(Object.keys(COPY) as CanonStatus[]).map((s) => (
        <span key={s} className="inline-flex items-center gap-1.5">
          <CanonBadge status={s} />
          <span className="hidden sm:inline">{COPY[s].title}</span>
        </span>
      ))}
    </div>
  );
}
