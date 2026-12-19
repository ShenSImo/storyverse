import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { useT } from "../../i18n";

/** Page header used by the list-style explorers. */
export function ExplorerHeader({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: ReactNode; children?: ReactNode }) {
  return (
    <header className="border-b border-line px-5 pt-7 pb-5 md:px-8">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-1.5 font-display text-3xl text-ink md:text-4xl">{title}</h1>
      {intro && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{intro}</p>}
      {children && <div className="mt-5">{children}</div>}
    </header>
  );
}

export function SearchField({ value, onChange, placeholder, label }: { value: string; onChange: (v: string) => void; placeholder: string; label: string }) {
  const t = useT();
  return (
    <div className="relative w-full max-w-sm">
      <Icon name="search" size={16} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-faint" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className="h-10 w-full rounded-xl border border-line bg-surface-1 pr-9 pl-9 text-sm text-ink placeholder:text-faint focus:border-gold/60 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label={t("explorer.clearSearch")}
          className="absolute top-1/2 right-2 grid size-6 -translate-y-1/2 place-items-center rounded-full text-faint hover:text-ink"
        >
          <Icon name="close" size={14} />
        </button>
      )}
    </div>
  );
}

export function FacetChips({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; count: number }[];
  value: string | null;
  onChange: (v: string | null) => void;
}) {
  const t = useT();
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <button type="button" className="chip" aria-pressed={value === null} onClick={() => onChange(null)}>
        {t("explorer.all")}
      </button>
      {options.map((o) => (
        <button key={o.value} type="button" className="chip" aria-pressed={value === o.value} onClick={() => onChange(value === o.value ? null : o.value)}>
          {o.value}
          <span className="text-faint">{o.count}</span>
        </button>
      ))}
    </div>
  );
}

/** Count of distinct metadata values, for facet chips. */
export function facetOptions<T extends { metadata?: Record<string, string | number | boolean> }>(items: T[], key: string) {
  const counts = new Map<string, number>();
  for (const it of items) {
    const v = it.metadata?.[key];
    if (v !== undefined) counts.set(String(v), (counts.get(String(v)) ?? 0) + 1);
  }
  return [...counts.entries()].map(([value, count]) => ({ value, count }));
}
