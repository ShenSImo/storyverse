import { Link } from "react-router-dom";
import type { Entity } from "../../data/types";
import { EntityGlyph } from "./EntityGlyph";
import { Icon, type IconName } from "./Icon";

/** A compact, navigable reference to an entity. */
export function EntityChip({ entity, to, sublabel }: { entity: Entity; to: string; sublabel?: string }) {
  return (
    <Link
      to={to}
      className="group flex items-center gap-3 rounded-xl border border-line bg-midnight/40 py-2 pr-3 pl-2 transition-colors hover:border-gold/50 hover:bg-gold/5"
    >
      <EntityGlyph id={entity.id} name={entity.name} latinName={entity.altName} type={entity.type} size={34} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-ink group-hover:text-gold-soft">{entity.name}</span>
        {sublabel && <span className="block truncate text-xs text-muted">{sublabel}</span>}
      </span>
      <Icon name="arrowRight" size={14} className="shrink-0 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-gold" />
    </Link>
  );
}

/** Navigable reference to a non-entity record (location, event). */
export function RecordLink({ to, icon, title, sublabel }: { to: string; icon: IconName; title: string; sublabel?: string }) {
  return (
    <Link
      to={to}
      className="group flex items-center gap-3 rounded-xl border border-line bg-midnight/40 px-3 py-2.5 transition-colors hover:border-gold/50 hover:bg-gold/5"
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-violet text-gold">
        <Icon name={icon} size={15} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-ink group-hover:text-gold-soft">{title}</span>
        {sublabel && <span className="block truncate text-xs text-muted">{sublabel}</span>}
      </span>
      <Icon name="arrowRight" size={14} className="shrink-0 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-gold" />
    </Link>
  );
}
