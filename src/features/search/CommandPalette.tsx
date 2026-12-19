import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useExplorerStore } from "../../state/explorerStore";
import { useUniverse } from "../universe/UniverseContext";
import { Icon, type IconName } from "../../components/shared/Icon";
import { paths } from "../../utils/paths";
import { matches } from "../../utils/search";
import { useT } from "../../i18n";

interface Result {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  alt?: string;
  icon: IconName;
  to: string;
}

/** Global quick-navigation across every record in the active universe. */
export function CommandPalette() {
  const open = useExplorerStore((s) => s.searchOpen);
  const setOpen = useExplorerStore((s) => s.setSearchOpen);
  const { slug, index } = useUniverse();
  const navigate = useNavigate();
  const t = useT();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Global shortcut: ⌘K / Ctrl+K, or "/" when not typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.matches?.("input, textarea, [contenteditable=true]");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const all = useMemo<Result[]>(() => {
    const ab = index.universe.vocabulary.ability;
    return [
      ...index.characters.map((c) => ({
        id: c.id,
        group: t("search.group.characters"),
        title: c.name,
        alt: c.altName,
        subtitle: String(c.metadata?.role ?? ""),
        icon: "users" as const,
        to: paths.characters(slug, c.id),
      })),
      ...index.abilities.map((a) => ({
        id: a.id,
        group: index.universe.vocabulary.abilityPlural,
        title: a.name,
        alt: a.altName,
        subtitle: t("search.abilityOf", { ability: ab, user: index.userOfAbility(a.id)?.name ?? t("search.unknownUser") }),
        icon: "spark" as const,
        to: paths.abilities(slug, a.id),
      })),
      ...index.locations.map((l) => ({
        id: l.id,
        group: t("search.group.locations"),
        title: l.name,
        alt: l.altName,
        subtitle: l.region,
        icon: "pin" as const,
        to: paths.map(slug, l.id),
      })),
      ...index.eventsInOrder.map((e) => ({
        id: e.id,
        group: t("search.group.events"),
        title: e.title,
        subtitle: `${String(e.sequence).padStart(2, "0")} · ${index.locationById.get(e.locationId ?? "")?.name ?? ""}`,
        icon: "timeline" as const,
        to: paths.timeline(slug, e.id),
      })),
    ];
  }, [index, slug, t]);

  const results = useMemo(
    () =>
      query.trim()
        ? all.filter((r) => matches(query, r.title, r.alt, r.subtitle))
        : all.filter((r) => r.group === t("search.group.characters") || r.group === t("search.group.locations")),
    [all, query, t],
  );

  useEffect(() => setActive(0), [query]);
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!open) return null;

  const go = (r: Result | undefined) => {
    if (!r) return;
    setOpen(false);
    navigate(r.to);
  };

  const groups = results.reduce<Record<string, { r: Result; i: number }[]>>((acc, r, i) => {
    (acc[r.group] ??= []).push({ r, i });
    return acc;
  }, {});

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-abyss/70 px-4 pt-[12vh] backdrop-blur-sm animate-fade-in" onMouseDown={() => setOpen(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t("search.open")}
        data-escape-owner
        className="surface-solid w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl shadow-black/60 animate-fade-up"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
          else if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((a) => Math.min(a + 1, results.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((a) => Math.max(a - 1, 0));
          } else if (e.key === "Enter") {
            e.preventDefault();
            go(results[active]);
          } else if (e.key === "Tab") {
            e.preventDefault();
            inputRef.current?.focus();
          }
        }}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Icon name="search" className="text-gold" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("search.placeholder", { abilities: index.universe.vocabulary.abilityPlural.toLowerCase() })}
            className="h-14 flex-1 bg-transparent text-base text-ink placeholder:text-faint focus:outline-none"
            aria-label={t("search.query")}
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${results[active].group}-${results[active].id}` : undefined}
          />
          <button type="button" onClick={() => setOpen(false)} className="rounded-md border border-line px-2 py-1 text-[11px] text-muted hover:text-ink" aria-label={t("search.close")}>
            Esc
          </button>
        </div>
        <ul ref={listRef} id="search-results" role="listbox" className="scroll-thin max-h-[52vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-4 py-10 text-center text-sm text-muted">
              {t("search.none", { q: query, character: index.characters[0]?.name, place: index.locations[index.locations.length - 1]?.name })}
            </li>
          )}
          {Object.entries(groups).map(([group, items]) => (
            <li key={group} role="presentation">
              <p className="px-3 pt-3 pb-1 text-[10.5px] font-semibold tracking-[0.2em] text-faint uppercase">{group}</p>
              <ul role="presentation">
                {items.map(({ r, i }) => (
                  <li
                    key={r.id}
                    id={`sr-${r.group}-${r.id}`}
                    role="option"
                    aria-selected={i === active}
                    data-index={i}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(r)}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 ${i === active ? "bg-gold/10 text-gold-soft" : "text-ink"}`}
                  >
                    <Icon name={r.icon} size={16} className={i === active ? "text-gold" : "text-faint"} />
                    <span className="flex-1 truncate text-sm">{r.title}</span>
                    <span className="truncate text-xs text-muted">{r.subtitle}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4 border-t border-line px-4 py-2 text-[11px] text-faint">
          <span>{t("search.hintMove")}</span>
          <span>{t("search.hintOpen")}</span>
          <span>{t("search.hintClose")}</span>
        </div>
      </div>
    </div>
  );
}
