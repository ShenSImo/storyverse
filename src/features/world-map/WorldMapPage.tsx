import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useUniverse } from "../universe/UniverseContext";
import { useExplorerStore, type MapCamera } from "../../state/explorerStore";
import { ContextPanel } from "../../components/panels/ContextPanel";
import { CanonBadge } from "../../components/shared/CanonBadge";
import { useIsDesktop } from "../../utils/useMediaQuery";
import { MapCanvas } from "./MapCanvas";
import { LocationPanel } from "./LocationPanel";
import { JourneyStrip } from "./JourneyStrip";
import { useT } from "../../i18n";

export function WorldMapPage() {
  const { slug, index } = useUniverse();
  const t = useT();
  const [params, setParams] = useSearchParams();
  const requested = params.get("loc");
  const selected = requested ? index.locationById.get(requested) ?? null : null;
  const isDesktop = useIsDesktop();

  const savedCamera = useExplorerStore((s) => s.cameras[slug]);
  const setCamera = useExplorerStore((s) => s.setCamera);
  const onCameraChange = useCallback((c: MapCamera) => setCamera(slug, c), [setCamera, slug]);
  // Only read the saved camera on mount; later updates flow out, not in.
  const [initialCamera] = useState(savedCamera);

  const select = useCallback(
    (id: string | null) => setParams(id ? { loc: id } : {}, { preventScrollReset: true }),
    [setParams],
  );

  const eventCounts = useMemo(
    () => Object.fromEntries(index.locations.map((l) => [l.id, index.events.filter((e) => e.locationId === l.id).length])),
    [index],
  );

  const panelOpen = Boolean(selected);
  const insets = isDesktop ? { right: panelOpen ? 432 : 0, bottom: 90 } : { right: 0, bottom: panelOpen ? window.innerHeight * 0.5 : 90 };

  return (
    <div className="relative h-full overflow-hidden bg-abyss">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_40%,rgba(41,33,61,0.6),transparent_70%)]" aria-hidden="true" />
      <MapCanvas
        map={index.map}
        locations={index.locations}
        locationById={index.locationById}
        selectedId={selected?.id ?? null}
        onSelect={select}
        accent={index.universe.theme.accent}
        initialCamera={initialCamera}
        onCameraChange={onCameraChange}
        insets={insets}
        eventCounts={eventCounts}
      />

      {/* Map title card */}
      <div
        className={`pointer-events-none absolute top-4 left-4 z-10 max-w-[min(360px,calc(100%-2rem))] md:top-6 md:left-6 ${panelOpen ? "max-lg:hidden" : ""}`}
      >
        <div className="pointer-events-auto rounded-2xl border border-line bg-midnight/80 px-4 py-3 backdrop-blur">
          <p className="eyebrow">{t("map.eyebrow")}</p>
          <h1 className="mt-1 font-display text-xl text-ink md:text-2xl">{index.map.title}</h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <CanonBadge status={index.map.canonStatus} />
            <span className="text-[11px] text-muted">{index.map.caption}</span>
          </div>
        </div>
      </div>

      {!selected && requested && (
        <div role="alert" className="absolute top-4 left-1/2 z-20 -translate-x-1/2 rounded-full border border-enemy/40 bg-midnight/90 px-4 py-2 text-xs text-ink">
          {t("map.notFound", { id: requested })}{" "}
          <button type="button" className="text-gold underline underline-offset-2" onClick={() => select(null)}>
            {t("map.clear")}
          </button>
        </div>
      )}

      <JourneyStrip
        route={index.map.route.map((id) => index.locationById.get(id)!).filter(Boolean)}
        selectedId={selected?.id ?? null}
        onSelect={select}
        panelOpen={panelOpen}
      />

      <ContextPanel open={panelOpen} onClose={() => select(null)} label={t("map.panel")} contentKey={selected?.id} variant="overlay">
        {selected && <LocationPanel location={selected} onSelectLocation={select} />}
      </ContextPanel>
    </div>
  );
}
