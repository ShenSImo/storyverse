import { Link } from "react-router-dom";
import type { Entity } from "../../data/types";
import { useUniverse } from "../universe/UniverseContext";
import { EvidenceNote, PanelSection } from "../../components/panels/ContextPanel";
import { CanonBadge } from "../../components/shared/CanonBadge";
import { EntityChip, RecordLink } from "../../components/shared/EntityChip";
import { EntityGlyph } from "../../components/shared/EntityGlyph";
import { Icon } from "../../components/shared/Icon";
import { paths } from "../../utils/paths";

const META_LABELS: Record<string, string> = {
  namesake: "Named after",
  namesakeGroup: "Naming motif",
  form: "Form",
};

export function AbilityDetail({ ability }: { ability: Entity }) {
  const { slug, index } = useUniverse();
  const vocab = index.universe.vocabulary;
  const user = index.userOfAbility(ability.id);
  const events = index.eventsFor(ability.id);
  const allies = user ? index.connectionsOf(user.id).filter((c) => c.relationship.type === "ally" || c.relationship.type === "family") : [];

  return (
    <article aria-labelledby="ability-title">
      <header className="relative overflow-hidden px-6 pt-7 pb-5">
        <div className="pointer-events-none absolute -top-16 -right-16 size-60 rounded-full bg-[var(--u-primary)] blur-3xl" aria-hidden="true" />
        <div className="relative flex items-start gap-5">
          <EntityGlyph id={ability.id} name={ability.name} type={ability.type} size={84} />
          <div className="min-w-0 pt-1 pr-8">
            <p className="eyebrow">{vocab.ability}</p>
            <h2 id="ability-title" className="mt-1 font-display text-3xl leading-tight text-ink">
              {ability.name}
            </h2>
            <div className="mt-2">
              <CanonBadge status={ability.canonStatus} />
            </div>
          </div>
        </div>
        <h3 className="relative mt-6 text-[11px] font-semibold tracking-[0.2em] text-muted uppercase">Ability</h3>
        <p className="relative mt-1.5 text-sm leading-relaxed text-ink/90">{ability.description}</p>
        <dl className="relative mt-4 grid grid-cols-2 gap-2 text-xs">
          {Object.entries(ability.metadata ?? {}).map(([k, v]) => (
            <div key={k} className="rounded-lg border border-line bg-midnight/40 px-3 py-2">
              <dt className="text-[10px] tracking-[0.16em] text-faint uppercase">{META_LABELS[k] ?? k}</dt>
              <dd className="mt-0.5 text-ink">{String(v)}</dd>
            </div>
          ))}
        </dl>
        {ability.tags.length > 0 && (
          <ul className="relative mt-3 flex flex-wrap gap-1.5" aria-label="Traits">
            {ability.tags.map((t) => (
              <li key={t} className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] text-ice/80">
                {t}
              </li>
            ))}
          </ul>
        )}
      </header>

      <PanelSection title={vocab.abilityUser}>
        {user ? (
          <Link
            to={paths.characters(slug, user.id)}
            className="group flex items-center gap-4 rounded-xl border border-gold/30 bg-gradient-to-r from-violet/80 to-transparent p-3 transition-colors hover:border-gold/70"
          >
            <EntityGlyph id={user.id} name={user.name} type="character" size={48} />
            <span className="min-w-0 flex-1">
              <span className="block font-display text-lg text-gold-soft">{user.name}</span>
              <span className="block text-xs text-muted">
                {String(user.metadata?.role ?? "")} · {String(user.metadata?.affiliation ?? "")}
              </span>
            </span>
            <span className="flex items-center gap-1 text-xs text-gold/80">
              Profile <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ) : (
          <p className="text-sm text-muted">No user recorded.</p>
        )}
      </PanelSection>

      <PanelSection title={`Events with ${user?.name ?? "its user"} · ${events.length}`}>
        {events.length ? (
          <ul className="grid gap-2">
            {events.map((e) => (
              <li key={e.id}>
                <RecordLink to={paths.timeline(slug, e.id)} icon="timeline" title={e.title} sublabel={index.locationById.get(e.locationId ?? "")?.name} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">No events linked in this sample.</p>
        )}
      </PanelSection>

      {allies.length > 0 && user && (
        <PanelSection title={`${user.name.split(" ")[0]}'s allies`}>
          <ul className="grid gap-2">
            {allies.slice(0, 4).map((c) => {
              const other = index.abilityOf(c.other.id);
              return (
                <li key={c.relationship.id}>
                  <EntityChip entity={c.other} to={paths.characters(slug, c.other.id)} sublabel={other ? `${vocab.ability}: ${other.name}` : c.relationship.label} />
                </li>
              );
            })}
          </ul>
        </PanelSection>
      )}

      <div className="px-6 pb-6">
        <EvidenceNote>{ability.evidenceNote ?? index.universe.sourceNote}</EvidenceNote>
      </div>
    </article>
  );
}
