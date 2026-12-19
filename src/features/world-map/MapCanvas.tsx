import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { Location, MapDefinition } from "../../data/types";
import type { MapCamera } from "../../state/explorerStore";
import { Icon } from "../../components/shared/Icon";
import { MapArt, routePath } from "./MapArt";

const TILT = 32; // degrees the map plane leans back
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

interface Props {
  map: MapDefinition;
  locations: Location[];
  locationById: Map<string, Location>;
  selectedId: string | null;
  onSelect: (id: string) => void;
  accent: string;
  initialCamera?: MapCamera;
  onCameraChange: (camera: MapCamera) => void;
  /** Space covered by overlays (panel / sheet), so focusing centres within the visible area. */
  insets: { right: number; bottom: number };
  /** Number of events per location, shown on markers. */
  eventCounts: Record<string, number>;
}

/**
 * Pan/zoom "camera" over a tilted 2.5D map plane.
 * Layers: viewport (input) → camera (2D translate/scale) → perspective → plane (rotateX) → art + markers.
 */
export function MapCanvas({
  map,
  locations,
  locationById,
  selectedId,
  onSelect,
  accent,
  initialCamera,
  onCameraChange,
  insets,
  eventCounts,
}: Props) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const anchorRefs = useRef(new Map<string, HTMLDivElement>());
  const [cam, setCam] = useState<MapCamera | null>(initialCamera ?? null);
  const [animate, setAnimate] = useState(false);
  const camRef = useRef(cam);
  camRef.current = cam;
  const onCameraChangeRef = useRef(onCameraChange);
  onCameraChangeRef.current = onCameraChange;
  const insetsRef = useRef(insets);
  insetsRef.current = insets;

  const route = routePath(map, locationById);
  const routeOrder = new Map(map.route.map((id, i) => [id, i + 1]));

  const viewportSize = () => {
    const el = viewportRef.current;
    return el ? { w: el.clientWidth, h: el.clientHeight } : { w: 1, h: 1 };
  };

  const fitZoom = useCallback(() => {
    const { w, h } = viewportSize();
    return Math.min(w / (map.width * 1.08), h / (map.height * 0.98)) * 0.92;
  }, [map.width, map.height]);

  const limits = useCallback(() => {
    const f = fitZoom();
    return { min: f * 0.75, max: Math.max(f * 3.2, 1.6) };
  }, [fitZoom]);

  /** Keep part of the map in view whatever the pan. */
  const constrain = useCallback(
    (c: MapCamera): MapCamera => {
      const { w, h } = viewportSize();
      const { min, max } = limits();
      const zoom = clamp(c.zoom, min, max);
      const mw = map.width * zoom;
      const mh = map.height * zoom;
      return {
        zoom,
        x: clamp(c.x, Math.min(w * 0.5 - mw, (w - mw) / 2), Math.max(w * 0.5, (w - mw) / 2)),
        y: clamp(c.y, Math.min(h * 0.5 - mh, (h - mh) / 2), Math.max(h * 0.5, (h - mh) / 2)),
      };
    },
    [limits, map.width, map.height],
  );

  const commit = useCallback(
    (c: MapCamera, withAnimation: boolean) => {
      const next = constrain(c);
      setAnimate(withAnimation);
      setCam(next);
      onCameraChangeRef.current(next);
    },
    [constrain],
  );

  const fit = useCallback(
    (withAnimation = true) => {
      const { w, h } = viewportSize();
      const zoom = fitZoom();
      commit({ zoom, x: (w - map.width * zoom) / 2, y: (h - map.height * zoom) / 2 - h * 0.03 }, withAnimation);
    },
    [commit, fitZoom, map.width, map.height],
  );

  const zoomAround = useCallback(
    (factor: number, cx?: number, cy?: number, withAnimation = true) => {
      const c = camRef.current;
      if (!c) return;
      const { w, h } = viewportSize();
      const px = cx ?? w / 2;
      const py = cy ?? h / 2;
      const { min, max } = limits();
      const zoom = clamp(c.zoom * factor, min, max);
      const k = zoom / c.zoom;
      commit({ zoom, x: px - (px - c.x) * k, y: py - (py - c.y) * k }, withAnimation);
    },
    [commit, limits],
  );

  /** Centre a location within the visible (un-occluded) part of the viewport. */
  const focusLocation = useCallback(
    (id: string) => {
      const anchor = anchorRefs.current.get(id);
      const camEl = cameraRef.current;
      const vp = viewportRef.current;
      const c = camRef.current;
      if (!anchor || !camEl || !vp || !c) return;
      const camRect = camEl.getBoundingClientRect();
      const current = camRect.width / map.width;
      const a = anchor.getBoundingClientRect();
      const lx = (a.left + a.width / 2 - camRect.left) / current;
      const ly = (a.top + a.height / 2 - camRect.top) / current;
      const { w, h } = viewportSize();
      const zoom = clamp(Math.max(c.zoom, fitZoom() * 1.55), limits().min, limits().max);
      const cx = (w - insetsRef.current.right) / 2;
      const cy = (h - insetsRef.current.bottom) / 2 + 30;
      commit({ zoom, x: cx - lx * zoom, y: cy - ly * zoom }, true);
    },
    [commit, fitZoom, limits, map.width],
  );

  // First layout: restore the saved camera or fit the map.
  useLayoutEffect(() => {
    if (!camRef.current) fit(false);
  }, []);

  // Move the camera when the selection changes.
  useEffect(() => {
    if (!selectedId) return;
    const raf = requestAnimationFrame(() => focusLocation(selectedId));
    return () => cancelAnimationFrame(raf);
  }, [selectedId, focusLocation]);

  // Keep the camera valid when the viewport is resized.
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const ro = new ResizeObserver(() => {
      const c = camRef.current;
      if (c) commit(c, false);
    });
    ro.observe(vp);
    return () => ro.disconnect();
  }, [commit]);

  // Wheel zoom (non-passive so the page does not scroll).
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = vp.getBoundingClientRect();
      const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      zoomAround(Math.exp(-delta * (e.ctrlKey ? 0.01 : 0.0018)), e.clientX - r.left, e.clientY - r.top, false);
    };
    vp.addEventListener("wheel", onWheel, { passive: false });
    return () => vp.removeEventListener("wheel", onWheel);
  }, [zoomAround]);

  // Drag-to-pan and two-finger pinch. Pointer capture starts only after a real drag,
  // so plain clicks still reach the markers.
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{ startX: number; startY: number; cam: MapCamera; moved: boolean; pinchDist?: number } | null>(null);
  const suppressClick = useRef(false);

  const onPointerDown = (e: ReactPointerEvent) => {
    if (e.button !== 0 || !camRef.current) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pts = [...pointers.current.values()];
    if (pts.length === 2) {
      gesture.current = {
        startX: (pts[0].x + pts[1].x) / 2,
        startY: (pts[0].y + pts[1].y) / 2,
        cam: camRef.current,
        moved: true,
        pinchDist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y),
      };
    } else {
      gesture.current = { startX: e.clientX, startY: e.clientY, cam: camRef.current, moved: false };
    }
  };

  const onPointerMove = (e: ReactPointerEvent) => {
    const g = gesture.current;
    if (!g || !pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pts = [...pointers.current.values()];
    const vp = viewportRef.current!;
    if (pts.length >= 2 && g.pinchDist) {
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const r = vp.getBoundingClientRect();
      const mx = (pts[0].x + pts[1].x) / 2 - r.left;
      const my = (pts[0].y + pts[1].y) / 2 - r.top;
      const { min, max } = limits();
      const zoom = clamp(g.cam.zoom * (dist / g.pinchDist), min, max);
      const k = zoom / g.cam.zoom;
      const sx = g.startX - r.left;
      const sy = g.startY - r.top;
      commit({ zoom, x: mx - (sx - g.cam.x) * k, y: my - (sy - g.cam.y) * k }, false);
      return;
    }
    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;
    if (!g.moved && Math.hypot(dx, dy) > 5) {
      g.moved = true;
      vp.setPointerCapture(e.pointerId);
    }
    if (g.moved) commit({ ...g.cam, x: g.cam.x + dx, y: g.cam.y + dy }, false);
  };

  const onPointerEnd = (e: ReactPointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (gesture.current?.moved) suppressClick.current = true;
    if (pointers.current.size === 0) {
      gesture.current = null;
      window.setTimeout(() => (suppressClick.current = false), 0);
    } else if (camRef.current) {
      const [p] = [...pointers.current.values()];
      gesture.current = { startX: p.x, startY: p.y, cam: camRef.current, moved: true };
    }
  };

  const onKeyDown = (e: ReactKeyboardEvent) => {
    if (e.target !== e.currentTarget || !camRef.current) return;
    const step = 80;
    const c = camRef.current;
    const keys: Record<string, () => void> = {
      ArrowLeft: () => commit({ ...c, x: c.x + step }, true),
      ArrowRight: () => commit({ ...c, x: c.x - step }, true),
      ArrowUp: () => commit({ ...c, y: c.y + step }, true),
      ArrowDown: () => commit({ ...c, y: c.y - step }, true),
      "+": () => zoomAround(1.3),
      "=": () => zoomAround(1.3),
      "-": () => zoomAround(1 / 1.3),
      "0": () => fit(),
    };
    const fn = keys[e.key];
    if (fn) {
      e.preventDefault();
      fn();
    }
  };

  const markerScale = cam ? clamp(0.95 / Math.pow(cam.zoom, 0.8), 0.7, 2.6) : 1;
  const cameraStyle = {
    width: map.width,
    height: map.height,
    transformOrigin: "0 0",
    transform: cam ? `translate3d(${cam.x}px, ${cam.y}px, 0) scale(${cam.zoom})` : undefined,
    transition: animate ? "transform 750ms var(--ease-out-soft), --ms 750ms var(--ease-out-soft)" : "none",
    visibility: cam ? "visible" : "hidden",
    "--ms": markerScale,
  } as CSSProperties;

  return (
    <div className="absolute inset-0">
      <div
        ref={viewportRef}
        tabIndex={0}
        role="application"
        aria-roledescription="map"
        aria-label={`${map.caption}. Drag or use arrow keys to pan, scroll or plus and minus to zoom, 0 to reset. Tab to reach location markers.`}
        className="absolute inset-0 cursor-grab touch-none overflow-hidden select-none focus-visible:outline-offset-[-4px] active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClickCapture={(e) => {
          if (suppressClick.current) {
            e.stopPropagation();
            e.preventDefault();
            suppressClick.current = false;
          }
        }}
        onKeyDown={onKeyDown}
      >
        <div ref={cameraRef} className="absolute top-0 left-0" style={cameraStyle}>
          <div className="absolute inset-0" style={{ perspective: "2200px", perspectiveOrigin: "50% 20%" }}>
            <div
              className="absolute inset-0"
              style={{ transform: `rotateX(${TILT}deg)`, transformStyle: "preserve-3d", transformOrigin: "50% 60%" }}
            >
              {/* drop shadow under the slab */}
              <div className="absolute inset-6 translate-y-8 rounded-[40px] bg-black/60 blur-2xl" aria-hidden="true" />
              <MapArt map={map} route={route} accent={accent} />
              {locations.map((loc) => (
                <div
                  key={loc.id}
                  ref={(el) => {
                    if (el) anchorRefs.current.set(loc.id, el);
                    else anchorRefs.current.delete(loc.id);
                  }}
                  className="absolute size-0"
                  style={{ left: loc.mapPosition.x, top: loc.mapPosition.y, transformStyle: "preserve-3d" }}
                >
                  <MarkerGround selected={loc.id === selectedId} />
                  <Marker
                    location={loc}
                    order={routeOrder.get(loc.id)}
                    events={eventCounts[loc.id] ?? 0}
                    selected={loc.id === selectedId}
                    onSelect={() => onSelect(loc.id)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Camera controls */}
      <div className="absolute top-[150px] left-4 z-10 flex flex-col overflow-hidden rounded-xl border border-line bg-midnight/80 backdrop-blur md:top-[172px] md:left-6">
        <MapButton label="Zoom in" icon="plus" onClick={() => zoomAround(1.35)} />
        <MapButton label="Zoom out" icon="minus" onClick={() => zoomAround(1 / 1.35)} />
        <MapButton label="Reset view" icon="reset" onClick={() => fit()} />
      </div>
    </div>
  );
}

function MapButton({ label, icon, onClick }: { label: string; icon: "plus" | "minus" | "reset"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid size-10 place-items-center border-b border-line text-muted transition-colors last:border-b-0 hover:bg-white/5 hover:text-gold"
    >
      <Icon name={icon} size={17} />
    </button>
  );
}

function MarkerGround({ selected }: { selected: boolean }) {
  return (
    <div className="pointer-events-none absolute" style={{ transform: "translate(-50%, -50%) scale(var(--ms))" }} aria-hidden="true">
      <svg width="64" height="64" viewBox="-32 -32 64 64" className="block overflow-visible">
        <ellipse rx="16" ry="16" fill="#000" opacity="0.45" />
        <circle r="9" fill="none" stroke={selected ? "#C6A66B" : "#A9C5DB"} strokeOpacity={selected ? 0.9 : 0.45} strokeWidth="1.5" />
        {selected && <circle r="14" fill="none" stroke="#C6A66B" strokeWidth="2" className="pulse-ring" />}
      </svg>
    </div>
  );
}

function Marker({
  location,
  order,
  events,
  selected,
  onSelect,
}: {
  location: Location;
  order?: number;
  events: number;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <div
      className="absolute bottom-0 left-0"
      style={{ transform: `translateX(-50%) rotateX(-${TILT}deg) scale(var(--ms))`, transformOrigin: "50% 100%" }}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={selected}
        aria-label={`${location.name}, ${location.region}${order ? `, stop ${order}` : ""}. ${events} event${events === 1 ? "" : "s"}.`}
        className="group flex flex-col items-center outline-none"
      >
        <span
          className={`flex items-center gap-2 rounded-full border py-1 pr-3 pl-1 whitespace-nowrap shadow-lg shadow-black/50 transition-all duration-300 group-focus-visible:ring-2 group-focus-visible:ring-gold ${
            selected
              ? "-translate-y-1 border-gold bg-gold text-midnight"
              : "border-line-strong bg-midnight/90 text-ink group-hover:-translate-y-0.5 group-hover:border-gold/70"
          }`}
        >
          <span
            className={`grid size-6 place-items-center rounded-full text-[11px] font-bold ${selected ? "bg-midnight text-gold" : "bg-violet text-gold"}`}
          >
            {order ?? "•"}
          </span>
          <span className="text-left leading-tight">
            <span className="block text-[13px] font-semibold">{location.name}</span>
            <span className={`block text-[10px] ${selected ? "text-midnight/70" : "text-muted"}`}>{location.region}</span>
          </span>
        </span>
        <span className={`h-7 w-px ${selected ? "bg-gold" : "bg-ice/50"}`} aria-hidden="true" />
        <span
          className={`-mt-0.5 size-2.5 rotate-45 border ${selected ? "border-gold bg-gold" : "border-ice bg-midnight"}`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
