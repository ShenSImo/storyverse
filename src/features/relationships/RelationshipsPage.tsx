import { useMemo } from "react";
import type { Relationship } from "../../data/types";
import { Link, useSearchParams } from "react-router-dom";
import { useUniverse } from "../universe/UniverseContext";
import { GRAPH_RELATIONSHIP_TYPES, useExplorerStore } from "../../state/explorerStore";
import { ContextPanel, PanelPlaceholder, PanelSection } from "../../components/panels/ContextPanel";
import { CanonBadge } from "../../components/shared/CanonBadge";
import { EntityGlyph } from "../../components/shared/EntityGlyph";
import { Icon } from "../../components/shared/Icon";
import { EmptyState } from "../../components/shared/States";
import { entityPath, paths } from "../../utils/paths";
import { forceLayout } from "./forceLayout";
import { NODE_COLORS, RelationshipGraph } from "./RelationshipGraph";
import { REL_STYLES, RelSwatch } from "./relationshipStyles";
import { ConnectionList } from "./ConnectionList";
import { useT } from "../../i18n";

export function RelationshipsPage() {
  const { slug, index } = useUniverse();
  const [params, setParams] = useSearchParams();
  const focus = params.get("focus");
  const filters = useExplorerStore((s) => s.relationshipFilters);
  const toggle = useExplorerStore((s) => s.toggleRelationshipFilter);
  const resetFilters = useExplorerStore((s) => s.resetRelationshipFilters);
  const view = useExplorerStore((s) => s.graphView);
  const setView = useExplorerStore((s) => s.setGraphView);
  const t = useT();

  const characterIds = useMemo(() => new Set(index.characters.map((c) => c.id)), [index.characters]);
  // Character ↔ character relationships only; ability use is shown in the Stand explorer.
  const edges = useMemo(
    () =>
      index.relationships.filter(
        (r) => (GRAPH_RELATIONSHIP_TYPES as string[]).includes(r.type) && characterIds.has(r.sourceId) && characterIds.has(r.targetId),
      ),
    [index.relationships, characterIds],
  );
  const nodes = useMemo(() => index.characters.filter((c) => edges.some((e) => e.sourceId === c.id || e.targetId === c.id)), [index.characters, edges]);
  const facetKey = index.characterFacet.key;
  const positions = useMemo(
    () =>
      forceLayout(
        nodes.map((n) => n.id),
        edges.map((e) => ({ source: e.sourceId, target: e.targetId })),
        { width: 1000, height: 680, groups: new Map(nodes.map((n) => [n.id, String(n.metadata?.[facetKey] ?? "")])) },
      ),
    [nodes, edges, facetKey],
  );

  const groupValues = useMemo(() => [...new Set(index.characters.map((c) => String(c.metadata?.[facetKey] ?? "")))], [index.characters, facetKey]);

  const selected = focus ? index.entityById.get(focus) : undefined;
  const select = (id: string | null) => setParams(id ? { focus: id } : {});
  const visibleEdges = edges.filter((e) => filters[e.type as keyof typeof filters]);
  const anyOff = GRAPH_RELATIONSHIP_TYPES.some((type) => !filters[type]);

  return (
    <div className="flex h-full">
      <div className="relative flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line px-5 pt-6 pb-4 md:px-8">
          <div>
            <p className="eyebrow">{t("rel.eyebrow")}</p>
            <h1 className="mt-1.5 font-display text-3xl text-ink">{t("rel.title")}</h1>
          </div>
          <div role="group" aria-label={t("rel.viewMode")} className="flex rounded-full border border-line p-1 text-xs">
            {(["graph", "list"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => setView(v)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 ${view === v ? "bg-gold text-midnight" : "text-muted hover:text-ink"}`}
              >
                <Icon name={v === "graph" ? "network" : "list"} size={14} />
                {t(v === "graph" ? "rel.graph" : "rel.list")}
              </button>
            ))}
          </div>
        </div>

        {/* Legend doubles as filter */}
        <div className="flex flex-wrap items-center gap-2 border-b border-line px-5 py-3 md:px-8" role="group" aria-label={t("rel.filter")}>
          <span className="mr-1 text-[10.5px] font-semibold tracking-[0.2em] text-faint uppercase">{t("rel.show")}</span>
          {GRAPH_RELATIONSHIP_TYPES.map((type) => {
            const s = REL_STYLES[type];
            const group = t(`rel.${type}.group`);
            const count = edges.filter((e) => e.type === type).length;
            return (
              <button
                key={type}
                type="button"
                className="chip"
                aria-pressed={filters[type]}
                onClick={() => toggle(type)}
                title={t(`rel.${type}.desc`)}
                aria-label={t("rel.filterAria", { group, n: count })}
              >
                <span aria-hidden="true" className="w-2.5 text-center" style={{ color: s.color }}>
                  {s.glyph}
                </span>
                <RelSwatch type={type} width={22} />
                {group}
                <span className="text-faint">{count}</span>
              </button>
            );
          })}
          {anyOff && (
            <button type="button" onClick={resetFilters} className="ml-1 text-xs text-gold underline-offset-2 hover:underline">
              {t("rel.showAll")}
            </button>
          )}
        </div>

        <div className="relative min-h-0 flex-1">
          {visibleEdges.length === 0 ? (
            <EmptyState
              icon="network"
              title={t("rel.empty.title")}
              action={
                <button type="button" className="btn-ghost" onClick={resetFilters}>
                  {t("rel.empty.action")}
                </button>
              }
            >
              {t("rel.empty.body")}
            </EmptyState>
          ) : view === "graph" ? (
            <>
              <div className="absolute inset-0 px-2 pt-2 pb-14 md:px-4">
                <RelationshipGraph
                  nodes={nodes}
                  edges={edges}
                  positions={positions}
                  activeTypes={filters}
                  selectedId={selected?.id ?? null}
                  onSelect={(id) => select(id === selected?.id ? null : id)}
                  groupKey={facetKey}
                  groupValues={groupValues}
                />
              </div>
              <div className="pointer-events-none absolute bottom-4 left-5 flex flex-wrap gap-3 rounded-xl border border-line bg-midnight/80 px-3 py-2 text-[11px] text-muted backdrop-blur md:left-8">
                <span className="text-faint">{t("rel.ring")}</span>
                {groupValues.map((g, i) => (
                  <span key={g} className="inline-flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full border-2" style={{ borderColor: NODE_COLORS[i % NODE_COLORS.length] }} />
                    {g}
                  </span>
                ))}
                <span className="hidden text-faint sm:inline">{t("rel.hint")}</span>
              </div>
            </>
          ) : (
            <RelationshipTable edges={visibleEdges} />
          )}
        </div>
      </div>

      <ContextPanel
        open={Boolean(focus)}
        onClose={() => select(null)}
        label={t("rel.panel")}
        contentKey={focus ?? undefined}
        placeholder={
          <PanelPlaceholder title={t("rel.placeholder.title")}>{t("rel.placeholder.body")}</PanelPlaceholder>
        }
      >
        {selected ? (
          <div>
            <header className="flex items-center gap-4 px-6 pt-6 pb-5">
              <EntityGlyph id={selected.id} name={selected.name} latinName={selected.altName} type={selected.type} size={64} />
              <div className="min-w-0 pr-8">
                <p className="eyebrow">{String(selected.metadata?.role ?? "")}</p>
                <h2 className="mt-1 font-display text-2xl text-ink">{selected.name}</h2>
                {selected.altName && <p className="text-xs text-muted">{selected.altName}</p>}
                <div className="mt-1.5">
                  <CanonBadge status={selected.canonStatus} />
                </div>
              </div>
            </header>
            <div className="px-6 pb-5">
              <Link to={paths.characters(slug, selected.id)} className="btn-primary w-full">
                {t("rel.openProfile")} <Icon name="arrowRight" size={15} />
              </Link>
            </div>
            <PanelSection title={t("rel.visible")}>
              <ConnectionList
                connections={index.connectionsOf(selected.id).filter((c) => filters[c.relationship.type as keyof typeof filters] && characterIds.has(c.other.id))}
                selfName={selected.name}
                hrefFor={(c) => paths.relationships(slug, c.other.id)}
                emptyText={t("rel.noVisible")}
              />
              <p className="mt-3 text-[11px] text-faint">{t("rel.focusHint")}</p>
            </PanelSection>
          </div>
        ) : (
          <EmptyState icon="info" title={t("rel.notFound.title")}>
            {t("rel.notFound.body", { id: focus ?? "" })}
          </EmptyState>
        )}
      </ContextPanel>
    </div>
  );
}

function RelationshipTable({ edges: list }: { edges: Relationship[] }) {
  const { slug, index } = useUniverse();
  const t = useT();
  return (
    <div className="scroll-thin absolute inset-0 overflow-y-auto px-5 py-4 md:px-8">
      <table className="w-full border-separate border-spacing-y-1.5 text-sm">
        <caption className="sr-only">{t("rel.table.caption")}</caption>
        <thead>
          <tr className="text-left text-[10.5px] tracking-[0.18em] text-faint uppercase">
            <th className="px-3 py-1 font-semibold">{t("rel.table.from")}</th>
            <th className="px-3 py-1 font-semibold">{t("rel.table.relationship")}</th>
            <th className="px-3 py-1 font-semibold">{t("rel.table.to")}</th>
            <th className="hidden px-3 py-1 font-semibold md:table-cell">{t("rel.table.evidence")}</th>
          </tr>
        </thead>
        <tbody>
          {list.map((r) => {
            const a = index.entityById.get(r.sourceId)!;
            const b = index.entityById.get(r.targetId)!;
            const s = REL_STYLES[r.type];
            return (
              <tr key={r.id} className="bg-surface-1/70">
                <td className="rounded-l-lg px-3 py-2.5">
                  <Link to={entityPath(slug, a)} className="text-ink hover:text-gold">
                    {a.name}
                  </Link>
                </td>
                <td className="px-3 py-2.5">
                  <span className="inline-flex items-center gap-2" style={{ color: s.color }}>
                    <span aria-hidden="true">{s.glyph}</span>
                    <span>
                      <span className="sr-only">{t(`rel.${r.type}.label`)}: </span>
                      {r.label}
                    </span>
                  </span>
                </td>
                <td className="px-3 py-2.5 md:rounded-none max-md:rounded-r-lg">
                  <Link to={entityPath(slug, b)} className="text-ink hover:text-gold">
                    {b.name}
                  </Link>
                </td>
                <td className="hidden rounded-r-lg px-3 py-2.5 text-xs text-muted md:table-cell">
                  <span className="flex items-center gap-2">
                    <CanonBadge status={r.canonStatus} compact />
                    {r.evidenceNote}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
