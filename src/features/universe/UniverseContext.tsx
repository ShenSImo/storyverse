import { createContext, use, useMemo, type ReactNode } from "react";
import type { UniverseCatalogEntry, UniverseData } from "../../data/types";
import { buildUniverseIndex, type UniverseIndex } from "../../utils/universeIndex";
import { localizeUniverse } from "../../utils/localize";
import { useLocale } from "../../i18n";

interface UniverseContextValue {
  slug: string;
  index: UniverseIndex;
}

const UniverseContext = createContext<UniverseContextValue | null>(null);

const cache = new Map<string, Promise<UniverseData>>();

/** Loads (once) a universe's data module. */
export function loadUniverse(entry: UniverseCatalogEntry): Promise<UniverseData> {
  let p = cache.get(entry.slug);
  if (!p) {
    if (!entry.load) return Promise.reject(new Error(`Universe "${entry.slug}" has no data yet.`));
    p = entry.load();
    p.catch(() => cache.delete(entry.slug));
    cache.set(entry.slug, p);
  }
  return p;
}

export function forgetUniverse(slug: string) {
  cache.delete(slug);
}

/** Suspends until the universe is loaded, then provides it — localised — to the tree. */
export function UniverseProvider({ entry, children }: { entry: UniverseCatalogEntry; children: ReactNode }) {
  const data = use(loadUniverse(entry));
  const locale = useLocale();
  const index = useMemo(() => buildUniverseIndex(localizeUniverse(data, locale)), [data, locale]);
  const value = useMemo(() => ({ slug: entry.slug, index }), [entry.slug, index]);
  return <UniverseContext value={value}>{children}</UniverseContext>;
}

export function useUniverse(): UniverseContextValue {
  const ctx = use(UniverseContext);
  if (!ctx) throw new Error("useUniverse must be used inside a UniverseProvider");
  return ctx;
}
