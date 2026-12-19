import { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useUniverse } from "../universe/UniverseContext";
import { useExplorerStore } from "../../state/explorerStore";
import { ContextPanel, PanelPlaceholder } from "../../components/panels/ContextPanel";
import { ExplorerHeader, FacetChips, SearchField, facetOptions } from "../../components/shared/ExplorerHeader";
import { EntityGlyph } from "../../components/shared/EntityGlyph";
import { EmptyState } from "../../components/shared/States";
import { paths } from "../../utils/paths";
import { matches } from "../../utils/search";
import { CharacterDetail } from "./CharacterDetail";
import { NotFoundDetail } from "../../components/panels/NotFoundDetail";

export function CharactersPage() {
  const { slug, index } = useUniverse();
  const { entityId } = useParams();
  const navigate = useNavigate();
  const query = useExplorerStore((s) => s.characterQuery);
  const setQuery = useExplorerStore((s) => s.setCharacterQuery);
  const facet = useExplorerStore((s) => s.characterFacet);
  const setFacet = useExplorerStore((s) => s.setCharacterFacet);
  const facetKey = index.characterFacet.key;

  const selected = entityId ? index.entityById.get(entityId) : undefined;
  const validSelection = selected?.type === "character" ? selected : undefined;

  const options = useMemo(() => facetOptions(index.characters, facetKey), [index.characters, facetKey]);
  const results = useMemo(
    () =>
      index.characters.filter((c) => {
        const ability = index.abilityOf(c.id);
        const inFacet = !facet || String(c.metadata?.[facetKey]) === facet;
        return inFacet && matches(query, c.name, ability?.name, String(c.metadata?.role ?? ""));
      }),
    [index, query, facet, facetKey],
  );

  return (
    <div className="flex h-full">
      <div className="scroll-thin min-w-0 flex-1 overflow-y-auto">
        <ExplorerHeader
          eyebrow="Character explorer"
          title="Characters"
          intro={`${index.characters.length} characters from ${index.universe.subtitle}. Select one to see their ${index.universe.vocabulary.ability}, connections and the events they shaped.`}
        >
          <div className="flex flex-col gap-4">
            <SearchField value={query} onChange={setQuery} placeholder={`Search by name or ${index.universe.vocabulary.ability}…`} label="Search characters" />
            <FacetChips label={`Filter by ${index.characterFacet.label.toLowerCase()}`} options={options} value={facet} onChange={setFacet} />
          </div>
        </ExplorerHeader>

        <div className="px-5 py-6 md:px-8">
          <p className="mb-4 text-xs text-muted" aria-live="polite">
            Showing {results.length} of {index.characters.length}
          </p>
          {results.length === 0 ? (
            <EmptyState
              title="No characters match"
              action={
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => {
                    setQuery("");
                    setFacet(null);
                  }}
                >
                  Clear search & filters
                </button>
              }
            >
              Nothing matches “{query}”{facet ? ` in ${facet}` : ""}. Try a first name such as “Jotaro”, or a {index.universe.vocabulary.ability} name.
            </EmptyState>
          ) : (
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((c, i) => {
                const ability = index.abilityOf(c.id);
                const active = c.id === validSelection?.id;
                return (
                  <li key={c.id} className="animate-fade-up" style={{ animationDelay: `${Math.min(i, 12) * 25}ms` }}>
                    <Link
                      to={paths.characters(slug, c.id)}
                      aria-current={active ? "true" : undefined}
                      className={`group flex h-full items-center gap-4 rounded-2xl border p-4 transition-all ${
                        active ? "border-gold/70 bg-gold/8 shadow-[0_0_0_1px_rgba(198,166,107,0.35)]" : "surface hover:-translate-y-0.5 hover:border-line-strong"
                      }`}
                    >
                      <EntityGlyph id={c.id} name={c.name} type="character" size={56} />
                      <span className="min-w-0 flex-1">
                        <span className={`block truncate font-display text-lg ${active ? "text-gold-soft" : "text-ink"}`}>{c.name}</span>
                        <span className="block truncate text-xs text-muted">
                          {String(c.metadata?.role ?? "")} · {String(c.metadata?.[facetKey] ?? "")}
                        </span>
                        {ability && (
                          <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-gold/90">
                            <span aria-hidden="true">◆</span>
                            {ability.name}
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      <ContextPanel
        open={Boolean(entityId)}
        onClose={() => navigate(paths.characters(slug))}
        label="Character details"
        contentKey={entityId}
        placeholder={
          <PanelPlaceholder title="Choose a character">
            Their {index.universe.vocabulary.ability}, relationships, events and source notes will appear here.
          </PanelPlaceholder>
        }
      >
        {validSelection ? (
          <CharacterDetail character={validSelection} />
        ) : (
          <NotFoundDetail kind="character" id={entityId} backTo={paths.characters(slug)} />
        )}
      </ContextPanel>
    </div>
  );
}
