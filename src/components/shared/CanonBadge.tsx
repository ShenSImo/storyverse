import type { CanonStatus } from "../../data/types";
import { useT } from "../../i18n";

const COPY: Record<CanonStatus, { className: string; mark: string }> = {
  canon: {
    className: "border-gold/50 text-gold-soft bg-gold/10",
    mark: "◆",
  },
  derived: {
    className: "border-ice/45 text-ice bg-ice/8",
    mark: "◇",
  },
  illustrative: {
    className: "border-assoc/60 border-dashed text-assoc bg-assoc/10",
    mark: "○",
  },
};

/** Evidence status pill. Uses a glyph + text, never color alone. */
export function CanonBadge({ status, compact = false }: { status: CanonStatus; compact?: boolean }) {
  const t = useT();
  const c = COPY[status];
  const label = t(`canon.${status}`);
  return (
    <span
      title={t(`canon.${status}.title`)}
      className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10.5px] font-semibold tracking-wide uppercase ${c.className}`}
    >
      <span aria-hidden="true">{c.mark}</span>
      {compact ? <span className="sr-only">{label}</span> : label}
    </span>
  );
}

export function CanonLegend() {
  const t = useT();
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
      {(Object.keys(COPY) as CanonStatus[]).map((s) => (
        <span key={s} className="inline-flex items-center gap-1.5">
          <CanonBadge status={s} />
          <span className="hidden sm:inline">{t(`canon.${s}.title`)}</span>
        </span>
      ))}
    </div>
  );
}
