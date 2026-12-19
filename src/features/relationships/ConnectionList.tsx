import { Link } from "react-router-dom";
import type { RelationshipType } from "../../data/types";
import type { Connection } from "../../utils/universeIndex";
import { CanonBadge } from "../../components/shared/CanonBadge";
import { EntityGlyph } from "../../components/shared/EntityGlyph";
import { Icon } from "../../components/shared/Icon";
import { REL_STYLES, RelSwatch } from "./relationshipStyles";
import { useT } from "../../i18n";

const ORDER: RelationshipType[] = ["family", "ally", "enemy", "associated_with"];
const SYMMETRIC = new Set<RelationshipType>(["ally"]);

/**
 * Relationships of one entity, grouped by type. Each row navigates to the connected entity.
 * Also serves as the text alternative to the relationship graph.
 */
export function ConnectionList({
  connections,
  hrefFor,
  selfName,
  emptyText,
}: {
  connections: Connection[];
  hrefFor: (c: Connection) => string;
  /** Name of the entity whose connections these are, used to spell out direction. */
  selfName: string;
  emptyText?: string;
}) {
  const t = useT();
  if (connections.length === 0) return <p className="text-sm text-muted">{emptyText ?? t("rel.noRecorded")}</p>;
  const groups = ORDER.map((t) => [t, connections.filter((c) => c.relationship.type === t)] as const).filter(([, list]) => list.length);

  return (
    <div className="grid gap-4">
      {groups.map(([type, list]) => (
        <div key={type}>
          <p className="mb-2 flex items-center gap-2 text-xs font-medium" style={{ color: REL_STYLES[type].color }}>
            <span aria-hidden="true" className="w-3 text-center">{REL_STYLES[type].glyph}</span>
            {t(`rel.${type}.group`)}
            <RelSwatch type={type} width={22} />
          </p>
          <ul className="grid gap-2">
            {list.map((c) => (
              <li key={c.relationship.id}>
                <Link
                  to={hrefFor(c)}
                  className="group flex items-start gap-3 rounded-xl border border-line bg-midnight/40 p-2.5 transition-colors hover:border-gold/50 hover:bg-gold/5"
                >
                  <EntityGlyph id={c.other.id} name={c.other.name} latinName={c.other.altName} type={c.other.type} size={34} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="truncate text-sm font-medium text-ink group-hover:text-gold-soft">{c.other.name}</span>
                      {c.relationship.canonStatus !== "canon" && <CanonBadge status={c.relationship.canonStatus} />}
                    </span>
                    <span className="block text-xs text-ink/75">{c.relationship.label}</span>
                    {!SYMMETRIC.has(c.relationship.type) && (
                      <span className="block text-[11px] text-muted">
                        {c.direction === "out" ? `${selfName} → ${c.other.name}` : `${c.other.name} → ${selfName}`}
                      </span>
                    )}
                    <span className="mt-1 block text-[11px] leading-snug text-faint">{c.relationship.evidenceNote}</span>
                  </span>
                  <Icon name="arrowRight" size={14} className="mt-1 shrink-0 text-faint group-hover:text-gold" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
