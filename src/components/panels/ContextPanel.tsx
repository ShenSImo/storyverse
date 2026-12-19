import { useEffect, type ReactNode } from "react";
import { Icon } from "../shared/Icon";
import { useT } from "../../i18n";

interface Props {
  open: boolean;
  onClose: () => void;
  /** Accessible label for the panel region. */
  label: string;
  /** Changes when the selection changes, replaying the entrance motion. */
  contentKey?: string;
  /** Shown in the desktop column when nothing is selected. Mobile hides the sheet instead. */
  placeholder?: ReactNode;
  /** column: a side column next to content. overlay: floats above a full-bleed canvas (the map). */
  variant?: "column" | "overlay";
  children?: ReactNode;
}

/**
 * Context panel: a right-hand column/overlay on desktop, a bottom sheet on small screens.
 */
export function ContextPanel({ open, onClose, label, contentKey, placeholder, variant = "column", children }: Props) {
  const t = useT();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !(e.target as HTMLElement)?.closest?.("[data-escape-owner]")) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const desktop =
    variant === "overlay"
      ? "lg:absolute lg:top-4 lg:right-4 lg:bottom-4 lg:w-[400px] lg:rounded-2xl lg:border lg:shadow-2xl lg:shadow-black/40"
      : "lg:relative lg:w-[420px] lg:shrink-0 lg:border-l lg:rounded-none";

  if (!open && (variant === "overlay" || !placeholder)) return null;

  return (
    <aside
      aria-label={label}
      className={[
        "surface-solid z-30 flex flex-col overflow-hidden border-line",
        "fixed inset-x-0 bottom-16 rounded-t-2xl border-t shadow-[0_-20px_60px_rgba(0,0,0,0.5)] lg:max-h-none lg:shadow-none",
        variant === "overlay" ? "max-h-[50dvh]" : "max-h-[70dvh]",
        "lg:inset-auto",
        desktop,
        open ? "animate-sheet-in lg:animate-panel-in" : "hidden lg:flex",
      ].join(" ")}
    >
      {/* drag handle affordance on mobile */}
      <div className="flex justify-center pt-2 lg:hidden" aria-hidden="true">
        <span className="h-1 w-10 rounded-full bg-line-strong" />
      </div>
      {open && (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full border border-line bg-midnight/70 text-muted transition-colors hover:border-line-strong hover:text-ink"
          aria-label={t("panel.close")}
        >
          <Icon name="close" size={16} />
        </button>
      )}
      <div key={contentKey} className={`scroll-thin flex-1 overflow-y-auto ${open ? "animate-fade-in" : ""}`}>
        {open ? children : placeholder}
      </div>
    </aside>
  );
}

export function PanelSection({ title, children, aside }: { title: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <section className="border-t border-line px-6 py-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-[11px] font-semibold tracking-[0.2em] text-muted uppercase">{title}</h3>
        {aside}
      </div>
      {children}
    </section>
  );
}

export function EvidenceNote({ children }: { children: ReactNode }) {
  const t = useT();
  return (
    <p className="flex gap-2 rounded-lg border border-line bg-midnight/50 px-3 py-2.5 text-xs leading-relaxed text-muted">
      <Icon name="book" size={14} className="mt-0.5 shrink-0 text-faint" />
      <span>
        <span className="font-semibold text-faint">{t("panel.sourceNote")}</span>
        {children}
      </span>
    </p>
  );
}

export function PanelPlaceholder({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-10 text-center">
      <span className="grid size-14 place-items-center rounded-full border border-dashed border-gold/40 text-gold">
        <Icon name="target" size={22} />
      </span>
      <p className="font-display text-xl text-ink">{title}</p>
      <p className="text-sm leading-relaxed text-muted">{children}</p>
    </div>
  );
}
