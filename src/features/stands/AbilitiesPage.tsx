import { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useUniverse } from "../universe/UniverseContext";
import { useExplorerStore } from "../../state/explorerStore";
import { ContextPanel, PanelPlaceholder } from "../../components/panels/ContextPanel";
import { ExplorerHeader, FacetChips, SearchField, facetOptions } from "../../components/shared/ExplorerHeader";
import { CanonBadge, CanonLegend } from "../../components/shared/CanonBadge";
import { EntityGlyph } from "../../components/shared/EntityGlyph";
import { EmptyState } from "../../components/shared/States";
import { NotFoundDetail } from "../../components/panels/NotFoundDetail";
import { paths } from "../../utils/paths";
import { matches } from "../../utils/search";
import { AbilityDetail } from "./AbilityDetail";
import { useT } from "../../i18n";

/** Ability-system explorer ("Stands" in JoJo). Labels come from the universe vocabulary. */
export function AbilitiesPage() {
  const { slug, index } = useUniverse();
  const { entityId } = useParams();
  const navigate = useNavigate();
  const t = useT();
  const vocab = index.universe.vocabulary;
  const query = useExplorerStore((s) => s.abilityQuery);
  const setQuery = useExplorerStore((s) => s.setAbilityQuery);
  const facet = useExplorerStore((s) => s.abilityFacet);
  const setFacet = useExplorerStore((s) => s.setAbilityFacet);
  const facetKey = index.abilityFacet.key;

  const selected = entityId ? index.entityById.get(entityId) : undefined;
  const valid = selected && selected.type !== "character" ? selected : undefined;
  const options = useMemo(() => facetOptions(index.abilities, facetKey), [index.abilities, facetKey]);

  const results = useMemo(
    () =>
      index.abilities.filter((a) => {
        const user = index.userOfAbility(a.id);
        const inFacet = !facet || String(a.metadata?.[facetKey]) === facet;
        return inFacet && matches(query, a.name, a.altName, user?.name, user?.altName, a.tags.join(" "), String(a.metadata?.namesake ?? ""));
      }),
    [index, query, facet, facetKey],
  );

  return (
    <div className="flex h-full">
      <div className="scroll-thin min-w-0 flex-1 overflow-y-auto">
        <ExplorerHeader
          eyebrow={t("ab.eyebrow", { ability: vocab.ability })}
          title={vocab.abilityPlural}
          intro={t("ab.intro", { n: index.abilities.length, abilities: vocab.abilityPlural.toLowerCase() })}
        >
          <div className="flex flex-col gap-4">
            <SearchField value={query} onChange={setQuery} placeholder={t("ab.searchPlaceholder", { ability: vocab.ability })} label={t("ab.searchLabel", { abilities: vocab.abilityPlural })} />
            <FacetChips label={t("explorer.filterBy", { label: index.abilityFacet.label.toLowerCase() })} options={options} value={facet} onChange={setFacet} />
          </div>
        </ExplorerHeader>

        <div className="px-5 py-6 md:px-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted" aria-live="polite">
              {t("explorer.showing", { n: results.length, total: index.abilities.length })}
            </p>
            <CanonLegend />
          </div>
          {results.length === 0 ? (
            <EmptyState
              title={t("ab.empty.title", { abilities: vocab.abilityPlural.toLowerCase() })}
              action={
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => {
                    setQuery("");
                    setFacet(null);
                  }}
                >
                  {t("explorer.clearAll")}
                </button>
              }
            >
              {t("ab.empty.body")}
            </EmptyState>
          ) : (
            <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 2xl:grid-cols-3">
              {results.map((a, i) => {
                const user = index.userOfAbility(a.id);
                const active = a.id === valid?.id;
                return (
                  <li key={a.id} className="animate-fade-up" style={{ animationDelay: `${Math.min(i, 12) * 25}ms` }}>
                    <Link
                      to={paths.abilities(slug, a.id)}
                      aria-current={active ? "true" : undefined}
                      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 transition-all ${
                        active ? "border-gold/70 bg-gold/8" : "surface hover:-translate-y-0.5 hover:border-line-strong"
                      }`}
                    >
                      <span className="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full bg-violet/70 blur-2xl" aria-hidden="true" />
                      <span className="relative flex items-start gap-4">
                        <EntityGlyph id={a.id} name={a.name} latinName={a.altName} type={a.type} size={52} />
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className={`truncate font-display text-xl ${active ? "text-gold-soft" : "text-ink"}`}>{a.name}</span>
                            <CanonBadge status={a.canonStatus} compact />
                          </span>
                          <span className="block text-xs text-muted">
                            {vocab.abilityUser}: <span className="text-ink/90">{user?.name ?? t("ab.unknown")}</span>
                          </span>
                        </span>
                      </span>
                      <span className="relative mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{a.description}</span>
                      <span className="relative mt-3 flex flex-wrap gap-1.5">
                        {a.tags.map((tag) => (
                          <span key={tag} className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] text-ice/80">
                            {tag}
                          </span>
                        ))}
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
        onClose={() => navigate(paths.abilities(slug))}
        label={t("ab.panel", { ability: vocab.ability })}
        contentKey={entityId}
        placeholder={
          <PanelPlaceholder title={t("ab.placeholder.title", { ability: vocab.ability })}>{t("ab.placeholder.body")}</PanelPlaceholder>
        }
      >
        {valid ? <AbilityDetail ability={valid} /> : <NotFoundDetail kind={vocab.ability} id={entityId} backTo={paths.abilities(slug)} />}
      </ContextPanel>
    </div>
  );
}
