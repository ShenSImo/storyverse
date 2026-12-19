import type { Entity, Location } from "../../data/types";
import { useUniverse } from "../universe/UniverseContext";
import { EvidenceNote, PanelSection } from "../../components/panels/ContextPanel";
import { CanonBadge } from "../../components/shared/CanonBadge";
import { EntityChip, RecordLink } from "../../components/shared/EntityChip";
import { Icon } from "../../components/shared/Icon";
import { paths } from "../../utils/paths";
import { useT } from "../../i18n";

export function LocationPanel({ location, onSelectLocation }: { location: Location; onSelectLocation: (id: string) => void }) {
  const { slug, index } = useUniverse();
  const t = useT();
  const events = index.eventsInOrder.filter((e) => e.locationId === location.id || location.relatedEventIds.includes(e.id));
  const people = location.relatedEntityIds.map((id) => index.entityById.get(id)).filter(Boolean) as Entity[];
  const route = index.map.route;
  const pos = route.indexOf(location.id);
  const prev = pos > 0 ? index.locationById.get(route[pos - 1]) : undefined;
  const next = pos >= 0 && pos < route.length - 1 ? index.locationById.get(route[pos + 1]) : undefined;

  return (
    <div>
      <header className="relative overflow-hidden px-6 pt-6 pb-5">
        <div className="pointer-events-none absolute -top-16 -right-10 size-48 rounded-full bg-[var(--u-primary)] blur-3xl" aria-hidden="true" />
        <p className="eyebrow relative flex items-center gap-2">
          <Icon name="pin" size={13} />
          {location.region}
          {pos >= 0 && <span className="text-faint">· {t("loc.stopOf", { n: pos + 1, total: route.length })}</span>}
        </p>
        <h2 className="relative mt-2 pr-10 font-display text-3xl text-ink">{location.name}</h2>
        {location.altName && <p className="relative mt-0.5 text-xs text-muted">{location.altName}</p>}
        <div className="relative mt-2">
          <CanonBadge status={location.canonStatus} />
        </div>
        <p className="relative mt-4 text-sm leading-relaxed text-ink/85">{location.description}</p>
      </header>

      <PanelSection title={t("loc.eventsHere", { n: events.length })}>
        {events.length ? (
          <ul className="grid gap-2">
            {events.map((e) => (
              <li key={e.id}>
                <RecordLink to={paths.timeline(slug, e.id)} icon="timeline" title={e.title} sublabel={t("loc.event", { n: String(e.sequence).padStart(2, "0") })} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">{t("loc.noEvents")}</p>
        )}
      </PanelSection>

      <PanelSection title={t("loc.characters", { n: people.length })}>
        <ul className="grid gap-2">
          {people.map((p) => (
            <li key={p.id}>
              <EntityChip entity={p} to={paths.characters(slug, p.id)} sublabel={String(p.metadata?.role ?? "")} />
            </li>
          ))}
        </ul>
      </PanelSection>

      {pos >= 0 && (
        <PanelSection title={t("loc.alongRoute")}>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={!prev}
              onClick={() => prev && onSelectLocation(prev.id)}
              className="btn-ghost justify-start disabled:opacity-35 disabled:hover:bg-transparent"
            >
              <Icon name="arrowLeft" size={15} />
              <span className="truncate">{prev ? prev.name : t("loc.start")}</span>
            </button>
            <button
              type="button"
              disabled={!next}
              onClick={() => next && onSelectLocation(next.id)}
              className="btn-ghost justify-end disabled:opacity-35 disabled:hover:bg-transparent"
            >
              <span className="truncate">{next ? next.name : t("loc.end")}</span>
              <Icon name="arrowRight" size={15} />
            </button>
          </div>
        </PanelSection>
      )}

      <div className="px-6 pb-6">
        <EvidenceNote>{location.evidenceNote}</EvidenceNote>
      </div>
    </div>
  );
}
