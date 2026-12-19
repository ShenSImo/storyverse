import { useEffect, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useUniverse } from "../universe/UniverseContext";
import { ContextPanel, PanelPlaceholder } from "../../components/panels/ContextPanel";
import { CanonBadge } from "../../components/shared/CanonBadge";
import { Icon } from "../../components/shared/Icon";
import { NotFoundDetail } from "../../components/panels/NotFoundDetail";
import { paths } from "../../utils/paths";
import { EventDetail } from "./EventDetail";
import type { StoryEvent } from "../../data/types";

export function TimelinePage() {
  const { slug, index } = useUniverse();
  const { eventId } = useParams();
  const navigate = useNavigate();
  const events = index.eventsInOrder;
  const selected = eventId ? index.eventById.get(eventId) : undefined;
  const pos = selected ? events.indexOf(selected) : -1;
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (!selected) return;
    listRef.current?.querySelector(`[data-event="${selected.id}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [selected]);

  // Group consecutive events by location → "chapters" of the journey.
  const chapters: { locationId?: string; events: StoryEvent[] }[] = [];
  for (const e of events) {
    const last = chapters[chapters.length - 1];
    if (last && last.locationId === e.locationId) last.events.push(e);
    else chapters.push({ locationId: e.locationId, events: [e] });
  }

  const go = (i: number) => events[i] && navigate(paths.timeline(slug, events[i].id));

  return (
    <div className="flex h-full">
      <div className="scroll-thin min-w-0 flex-1 overflow-y-auto">
        <header className="border-b border-line px-5 pt-7 pb-5 md:px-8">
          <p className="eyebrow">Event timeline</p>
          <h1 className="mt-1.5 font-display text-3xl text-ink md:text-4xl">The journey, in order</h1>
          <p className="mt-3 flex max-w-2xl items-start gap-2 rounded-xl border border-dashed border-assoc/50 bg-assoc/8 px-3 py-2.5 text-xs leading-relaxed text-ink/85">
            <span className="mt-px">
              <CanonBadge status="illustrative" />
            </span>
            <span>
              Sequence numbers follow the general route of the journey. This is a simplified, illustrative ordering — not a chapter-by-chapter
              chronology. Each event's own badge shows how well its content is sourced.
            </span>
          </p>

          {/* Scrubber */}
          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted hover:border-gold/60 hover:text-gold disabled:opacity-30 disabled:hover:border-line disabled:hover:text-muted"
              onClick={() => go(pos - 1)}
              disabled={pos <= 0}
              aria-label="Previous event"
            >
              <Icon name="chevronLeft" size={16} />
            </button>
            <ol className="relative flex flex-1 items-center justify-between" aria-label="Jump to event">
              <span className="absolute inset-x-1 top-1/2 h-px -translate-y-1/2 bg-line-strong" aria-hidden="true" />
              <span
                className="absolute top-1/2 left-1 h-px -translate-y-1/2 bg-gold transition-all duration-500"
                style={{ width: pos >= 0 ? `calc(${(pos / (events.length - 1)) * 100}% - 8px)` : 0 }}
                aria-hidden="true"
              />
              {events.map((e, i) => (
                <li key={e.id} className="relative">
                  <Link
                    to={paths.timeline(slug, e.id)}
                    aria-label={`Event ${e.sequence}: ${e.title}`}
                    aria-current={i === pos ? "step" : undefined}
                    title={`${e.sequence}. ${e.title}`}
                    className={`block rotate-45 border transition-all ${
                      i === pos ? "size-3.5 border-gold bg-gold" : i < pos ? "size-2.5 border-gold/70 bg-gold/60" : "size-2.5 border-ice/60 bg-midnight hover:border-gold"
                    }`}
                  />
                </li>
              ))}
            </ol>
            <button
              type="button"
              className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted hover:border-gold/60 hover:text-gold disabled:opacity-30 disabled:hover:border-line disabled:hover:text-muted"
              onClick={() => go(pos + 1)}
              disabled={pos >= events.length - 1}
              aria-label={pos < 0 ? "Start at the first event" : "Next event"}
            >
              <Icon name="chevronRight" size={16} />
            </button>
          </div>
        </header>

        <ol ref={listRef} className="px-5 py-6 md:px-8">
          {chapters.map((ch, ci) => {
            const loc = ch.locationId ? index.locationById.get(ch.locationId) : undefined;
            return (
              <li key={`${ch.locationId}-${ci}`} className="relative pb-2">
                <div className="sticky top-0 z-10 -mx-2 mb-2 flex items-center gap-2 bg-midnight/90 px-2 py-2 backdrop-blur">
                  <Icon name="pin" size={14} className="text-gold" />
                  {loc ? (
                    <Link to={paths.map(slug, loc.id)} className="text-sm font-medium text-ink hover:text-gold">
                      {loc.name}
                    </Link>
                  ) : (
                    <span className="text-sm text-muted">Unplaced</span>
                  )}
                  {loc && <span className="text-xs text-faint">{loc.region}</span>}
                </div>
                <ol className="relative ml-[15px] border-l border-line-strong pl-7">
                  {ch.events.map((e) => {
                    const active = e.id === selected?.id;
                    const people = e.participantIds.map((id) => index.entityById.get(id)?.name).filter(Boolean);
                    return (
                      <li key={e.id} data-event={e.id} className="relative pb-4">
                        <span
                          className={`absolute top-5 -left-[37px] grid size-[19px] place-items-center rounded-full border text-[9px] font-bold ${
                            active ? "border-gold bg-gold text-midnight" : "border-line-strong bg-midnight text-muted"
                          }`}
                          aria-hidden="true"
                        >
                          {e.sequence}
                        </span>
                        <Link
                          to={paths.timeline(slug, e.id)}
                          aria-current={active ? "true" : undefined}
                          className={`group block rounded-2xl border p-4 transition-all ${
                            active ? "border-gold/70 bg-gold/8" : "surface hover:border-line-strong"
                          }`}
                        >
                          <span className="flex items-center justify-between gap-3">
                            <span className="text-[10.5px] font-semibold tracking-[0.2em] text-faint uppercase">Event {String(e.sequence).padStart(2, "0")}</span>
                            <CanonBadge status={e.canonStatus} />
                          </span>
                          <span className={`mt-1 block font-display text-xl ${active ? "text-gold-soft" : "text-ink"}`}>{e.title}</span>
                          <span className="mt-1.5 line-clamp-2 block text-sm leading-relaxed text-muted">{e.description}</span>
                          <span className="mt-2.5 block truncate text-xs text-faint">
                            <Icon name="users" size={12} className="mr-1 inline align-[-2px]" />
                            {people.join(" · ")}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </li>
            );
          })}
        </ol>
      </div>

      <ContextPanel
        open={Boolean(eventId)}
        onClose={() => navigate(paths.timeline(slug))}
        label="Event details"
        contentKey={eventId}
        placeholder={
          <PanelPlaceholder title="Choose an event">
            Who was there, where it happened, and the source note behind it.
          </PanelPlaceholder>
        }
      >
        {selected ? <EventDetail event={selected} onStep={(d) => go(pos + d)} position={pos} total={events.length} /> : <NotFoundDetail kind="event" id={eventId} backTo={paths.timeline(slug)} />}
      </ContextPanel>
    </div>
  );
}
