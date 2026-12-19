import { Link } from "react-router-dom";
import type { Entity } from "../../data/types";
import { useUniverse } from "../universe/UniverseContext";
import { EvidenceNote, PanelSection } from "../../components/panels/ContextPanel";
import { CanonBadge } from "../../components/shared/CanonBadge";
import { EntityGlyph } from "../../components/shared/EntityGlyph";
import { RecordLink } from "../../components/shared/EntityChip";
import { Icon } from "../../components/shared/Icon";
import { ConnectionList } from "../relationships/ConnectionList";
import { entityPath, paths } from "../../utils/paths";
import { useT, type StringKey } from "../../i18n";

export function CharacterDetail({ character }: { character: Entity }) {
  const { slug, index } = useUniverse();
  const t = useT();
  const vocab = index.universe.vocabulary;
  const ability = index.abilityOf(character.id);
  const connections = index.connectionsOf(character.id);
  const events = index.eventsFor(character.id);
  const places = index.locationsFor(character.id);
  const meta = character.metadata ?? {};

  return (
    <article aria-labelledby="character-title">
      <header className="relative overflow-hidden px-6 pt-7 pb-5">
        <div className="pointer-events-none absolute -top-20 -left-10 size-56 rounded-full bg-[var(--u-primary)] blur-3xl" aria-hidden="true" />
        <div className="relative flex items-start gap-5">
          <EntityGlyph id={character.id} name={character.name} latinName={character.altName} type="character" size={88} showPlaceholderNote />
          <div className="min-w-0 pt-1 pr-8">
            <p className="eyebrow">{String(meta.role ?? t("char.default"))}</p>
            <h2 id="character-title" className="mt-1 font-display text-[1.75rem] leading-tight text-ink">
              {character.name}
            </h2>
            {character.altName && <p className="mt-0.5 text-xs text-muted">{character.altName}</p>}
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <CanonBadge status={character.canonStatus} />
              {meta.affiliation && <span className="text-xs text-muted">{String(meta.affiliation)}</span>}
            </div>
          </div>
        </div>
        <p className="relative mt-6 text-sm leading-relaxed text-ink/85">{character.description}</p>
        <dl className="relative mt-4 grid grid-cols-2 gap-2 text-xs">
          {Object.entries(meta).map(([k, v]) => (
            <div key={k} className="rounded-lg border border-line bg-midnight/40 px-3 py-2">
              <dt className="text-[10px] tracking-[0.16em] text-faint uppercase">{t(`meta.${k}` as StringKey)}</dt>
              <dd className="mt-0.5 text-ink">{String(v)}</dd>
            </div>
          ))}
        </dl>
      </header>

      <PanelSection title={vocab.ability}>
        {ability ? (
          <Link
            to={entityPath(slug, ability)}
            className="group flex items-center gap-4 rounded-xl border border-gold/30 bg-gradient-to-r from-violet/80 to-transparent p-3 transition-colors hover:border-gold/70"
          >
            <EntityGlyph id={ability.id} name={ability.name} latinName={ability.altName} type={ability.type} size={48} />
            <span className="min-w-0 flex-1">
              <span className="block font-display text-lg text-gold-soft">{ability.name}</span>
              <span className="line-clamp-2 block text-xs text-muted">{ability.description}</span>
            </span>
            <Icon name="arrowRight" size={16} className="shrink-0 text-gold/70 transition-transform group-hover:translate-x-0.5" />
          </Link>
        ) : (
          <p className="text-sm text-muted">{t("char.noAbility", { ability: vocab.ability })}</p>
        )}
      </PanelSection>

      <PanelSection
        title={t("char.relationships", { n: connections.length })}
        aside={
          <Link to={paths.relationships(slug, character.id)} className="inline-flex items-center gap-1 text-xs text-gold hover:text-gold-soft">
            {t("char.viewInGraph")} <Icon name="network" size={13} />
          </Link>
        }
      >
        <ConnectionList connections={connections} selfName={character.name} hrefFor={(c) => entityPath(slug, c.other)} />
      </PanelSection>

      <PanelSection title={t("char.events", { n: events.length })}>
        {events.length ? (
          <ul className="grid gap-2">
            {events.map((e) => (
              <li key={e.id}>
                <RecordLink
                  to={paths.timeline(slug, e.id)}
                  icon="timeline"
                  title={e.title}
                  sublabel={t("char.eventSub", { n: String(e.sequence).padStart(2, "0"), place: index.locationById.get(e.locationId ?? "")?.name ?? t("char.unknownPlace") })}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">{t("char.noEvents")}</p>
        )}
      </PanelSection>

      {places.length > 0 && (
        <PanelSection title={t("char.places", { n: places.length })}>
          <ul className="flex flex-wrap gap-2">
            {places.map((l) => (
              <li key={l.id}>
                <Link to={paths.map(slug, l.id)} className="chip hover:border-gold/50">
                  <Icon name="pin" size={12} className="text-gold" />
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </PanelSection>
      )}

      <div className="px-6 pb-6">
        <EvidenceNote>{character.evidenceNote ?? index.universe.sourceNote}</EvidenceNote>
      </div>
    </article>
  );
}
