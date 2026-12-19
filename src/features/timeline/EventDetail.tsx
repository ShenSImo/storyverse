import { Link } from "react-router-dom";
import type { Entity, StoryEvent } from "../../data/types";
import { useUniverse } from "../universe/UniverseContext";
import { EvidenceNote, PanelSection } from "../../components/panels/ContextPanel";
import { CanonBadge } from "../../components/shared/CanonBadge";
import { EntityChip, RecordLink } from "../../components/shared/EntityChip";
import { Icon } from "../../components/shared/Icon";
import { entityPath, paths } from "../../utils/paths";
import { useT } from "../../i18n";

export function EventDetail({
  event,
  onStep,
  position,
  total,
}: {
  event: StoryEvent;
  onStep: (delta: number) => void;
  position: number;
  total: number;
}) {
  const { slug, index } = useUniverse();
  const t = useT();
  const vocab = index.universe.vocabulary;
  const location = event.locationId ? index.locationById.get(event.locationId) : undefined;
  const participants = event.participantIds.map((id) => index.entityById.get(id)).filter(Boolean) as Entity[];
  const abilities = participants.map((p) => index.abilityOf(p.id)).filter(Boolean) as Entity[];

  return (
    <article aria-labelledby="event-title">
      <header className="relative overflow-hidden px-6 pt-7 pb-5">
        <div className="pointer-events-none absolute -top-16 -right-10 size-52 rounded-full bg-[var(--u-primary)] blur-3xl" aria-hidden="true" />
        <p className="eyebrow relative">
          {t("tl.event", { n: String(event.sequence).padStart(2, "0") })} <span className="text-faint">{t("ev.of", { n: total })}</span>
        </p>
        <h2 id="event-title" className="relative mt-1.5 pr-10 font-display text-3xl leading-tight text-ink">
          {event.title}
        </h2>
        <div className="relative mt-2">
          <CanonBadge status={event.canonStatus} />
        </div>
        <p className="relative mt-4 text-sm leading-relaxed text-ink/90">{event.description}</p>
      </header>

      {location && (
        <PanelSection title={t("ev.where")}>
          <RecordLink to={paths.map(slug, location.id)} icon="pin" title={location.name} sublabel={t("ev.showOnMap", { region: location.region })} />
        </PanelSection>
      )}

      <PanelSection title={t("ev.who", { n: participants.length })}>
        <ul className="grid gap-2">
          {participants.map((p) => (
            <li key={p.id}>
              <EntityChip entity={p} to={entityPath(slug, p)} sublabel={String(p.metadata?.role ?? "")} />
            </li>
          ))}
        </ul>
      </PanelSection>

      {abilities.length > 0 && (
        <PanelSection title={t("ev.abilitiesInvolved", { abilities: vocab.abilityPlural })}>
          <ul className="flex flex-wrap gap-2">
            {abilities.map((a) => (
              <li key={a.id}>
                <EntityChipInline ability={a} slug={slug} />
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] text-faint">{t("ev.abilitiesNote", { abilities: vocab.abilityPlural })}</p>
        </PanelSection>
      )}

      <PanelSection title={t("ev.step")}>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" className="btn-ghost justify-start disabled:opacity-35" onClick={() => onStep(-1)} disabled={position <= 0}>
            <Icon name="arrowLeft" size={15} /> {t("ev.previous")}
          </button>
          <button type="button" className="btn-ghost justify-end disabled:opacity-35" onClick={() => onStep(1)} disabled={position >= total - 1}>
            {t("ev.next")} <Icon name="arrowRight" size={15} />
          </button>
        </div>
      </PanelSection>

      <div className="px-6 pb-6">
        <EvidenceNote>{event.evidenceNote}</EvidenceNote>
      </div>
    </article>
  );
}


function EntityChipInline({ ability, slug }: { ability: Entity; slug: string }) {
  return (
    <Link to={entityPath(slug, ability)} className="chip hover:border-gold/50">
      <span aria-hidden="true" className="text-gold">
        ◆
      </span>
      {ability.name}
    </Link>
  );
}
