import type { Location } from "../../data/types";
import { useT } from "../../i18n";

/** Compact ordered list of map stops — a second, keyboard-friendly way to move around the map. */
export function JourneyStrip({
  route,
  selectedId,
  onSelect,
  panelOpen,
}: {
  route: Location[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  panelOpen: boolean;
}) {
  const t = useT();
  return (
    <nav
      aria-label={t("map.journeyStops")}
      className={`absolute bottom-3 left-3 z-10 rounded-2xl border border-line bg-midnight/85 backdrop-blur md:bottom-5 md:left-6 ${
        panelOpen ? "right-3 max-lg:hidden md:right-6 lg:right-[440px]" : "right-3 md:right-6"
      }`}
    >
      <div className="flex items-center gap-3 px-3 py-2.5">
        <span className="hidden shrink-0 pl-1 text-[10.5px] font-semibold tracking-[0.2em] text-faint uppercase xl:block">{t("map.route")}</span>
        <ol className="scroll-thin flex flex-1 items-center gap-1 overflow-x-auto">
          {route.map((loc, i) => {
            const active = loc.id === selectedId;
            return (
              <li key={loc.id} className="flex shrink-0 items-center gap-1">
                {i > 0 && <span className="h-px w-3 bg-line-strong md:w-5" aria-hidden="true" />}
                <button
                  type="button"
                  onClick={() => onSelect(loc.id)}
                  aria-current={active ? "location" : undefined}
                  className={`flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs whitespace-nowrap transition-colors ${
                    active ? "border-gold bg-gold/15 text-gold-soft" : "border-transparent text-muted hover:border-line hover:text-ink"
                  }`}
                >
                  <span className={`grid size-5 place-items-center rounded-full text-[10px] font-bold ${active ? "bg-gold text-midnight" : "bg-violet text-gold"}`}>
                    {i + 1}
                  </span>
                  {loc.name}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
