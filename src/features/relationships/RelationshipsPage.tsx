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

export function RelationshipsPage() {
  const { slug, index } = useUniverse();
  const [params, setParams] = useSearchParams();
  const focus = params.get("focus");
  const filters = useExplorerStore((s) => s.relationshipFilters);
  const toggle = useExplorerStore((s) => s.toggleRelationshipFilter);
  const resetFilters = useExplorerStore((s) => s.resetRelationshipFilters);
  const view = useExplorerStore((s) => s.graphView);
  const setView = useExplorerStore((s) => s.setGraphView);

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
  const anyOff = GRAPH_RELATIONSHIP_TYPES.some((t) => !filters[t]);

  return (
    <div className="flex h-full">
      <div className="relative flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line px-5 pt-6 pb-4 md:px-8">
          <div>
            <p className="eyebrow">Relationship explorer</p>
            <h1 className="mt-1.5 font-display text-3xl text-ink">Who is bound to whom</h1>
          </div>
          <div role="group" aria-label="View mode" className="flex rounded-full border border-line p-1 text-xs">
            {(["graph", "list"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => setView(v)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 capitalize ${view === v ? "bg-gold text-midnight" : "text-muted hover:text-ink"}`}
              >
                <Icon name={v === "graph" ? "network" : "list"} size={14} />
                {v}
              </button>
            ))}
          </div>
        </div>

        {/* Legend doubles as filter */}
        <div className="flex flex-wrap items-center gap-2 border-b border-line px-5 py-3 md:px-8" role="group" aria-label="Filter relationship types">
          <span className="mr-1 text-[10.5px] font-semibold tracking-[0.2em] text-faint uppercase">Show</span>
          {GRAPH_RELATIONSHIP_TYPES.map((t) => {
            const s = REL_STYLES[t];
            const count = edges.filter((e) => e.type === t).length;
            return (
              <button
                key={t}
                type="button"
                className="chip"
                aria-pressed={filters[t]}
                onClick={() => toggle(t)}
                title={s.description}
                aria-label={`${s.group}, ${count} relationships`}
              >
                <span aria-hidden="true" className="w-2.5 text-center" style={{ color: s.color }}>
                  {s.glyph}
                </span>
                <RelSwatch type={t} width={22} />
                {s.group}
                <span className="text-faint">{count}</span>
              </button>
            );
          })}
          {anyOff && (
            <button type="button" onClick={resetFilters} className="ml-1 text-xs text-gold underline-offset-2 hover:underline">
              Show all
            </button>
          )}
        </div>

        <div className="relative min-h-0 flex-1">
          {visibleEdges.length === 0 ? (
            <EmptyState
              icon="network"
              title="All relationship types are hidden"
              action={
                <button type="button" className="btn-ghost" onClick={resetFilters}>
                  Show all types
                </button>
              }
            >
              Turn on at least one type above to see connections.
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
                <span className="text-faint">Ring:</span>
                {groupValues.map((g, i) => (
                  <span key={g} className="inline-flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full border-2" style={{ borderColor: NODE_COLORS[i % NODE_COLORS.length] }} />
                    {g}
                  </span>
                ))}
                <span className="hidden text-faint sm:inline">· Click a node, or Tab + Enter</span>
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
        label="Selected character connections"
        contentKey={focus ?? undefined}
        placeholder={
          <PanelPlaceholder title="Select a character node">
            Connections, labels and source notes for that character will appear here. Lines are styled by type, so colour is never the only cue.
          </PanelPlaceholder>
        }
      >
        {selected ? (
          <div>
            <header className="flex items-center gap-4 px-6 pt-6 pb-5">
              <EntityGlyph id={selected.id} name={selected.name} type={selected.type} size={64} />
              <div className="min-w-0 pr-8">
                <p className="eyebrow">{String(selected.metadata?.role ?? "")}</p>
                <h2 className="mt-1 font-display text-2xl text-ink">{selected.name}</h2>
                <div className="mt-1.5">
                  <CanonBadge status={selected.canonStatus} />
                </div>
              </div>
            </header>
            <div className="px-6 pb-5">
              <Link to={paths.characters(slug, selected.id)} className="btn-primary w-full">
                Open full profile <Icon name="arrowRight" size={15} />
              </Link>
            </div>
            <PanelSection title="Visible connections">
              <ConnectionList
                connections={index.connectionsOf(selected.id).filter((c) => filters[c.relationship.type as keyof typeof filters] && characterIds.has(c.other.id))}
                selfName={selected.name}
                hrefFor={(c) => paths.relationships(slug, c.other.id)}
                emptyText="No connections of the selected types."
              />
              <p className="mt-3 text-[11px] text-faint">Selecting a connection moves the graph focus to that character.</p>
            </PanelSection>
          </div>
        ) : (
          <EmptyState icon="info" title="Character not found">
            “{focus}” is not part of this graph.
          </EmptyState>
        )}
      </ContextPanel>
    </div>
  );
}

function RelationshipTable({ edges: list }: { edges: Relationship[] }) {
  const { slug, index } = useUniverse();
  return (
    <div className="scroll-thin absolute inset-0 overflow-y-auto px-5 py-4 md:px-8">
      <table className="w-full border-separate border-spacing-y-1.5 text-sm">
        <caption className="sr-only">All visible character relationships</caption>
        <thead>
          <tr className="text-left text-[10.5px] tracking-[0.18em] text-faint uppercase">
            <th className="px-3 py-1 font-semibold">From</th>
            <th className="px-3 py-1 font-semibold">Relationship</th>
            <th className="px-3 py-1 font-semibold">To</th>
            <th className="hidden px-3 py-1 font-semibold md:table-cell">Evidence</th>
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
                      <span className="sr-only">{s.label}: </span>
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
