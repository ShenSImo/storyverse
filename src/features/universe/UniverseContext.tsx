import { createContext, use, type ReactNode } from "react";
import type { UniverseCatalogEntry } from "../../data/types";
import { buildUniverseIndex, type UniverseIndex } from "../../utils/universeIndex";

interface UniverseContextValue {
  slug: string;
  index: UniverseIndex;
}

const UniverseContext = createContext<UniverseContextValue | null>(null);

const cache = new Map<string, Promise<UniverseIndex>>();

/** Loads (once) and indexes a universe's data module. */
export function loadUniverse(entry: UniverseCatalogEntry): Promise<UniverseIndex> {
  let p = cache.get(entry.slug);
  if (!p) {
    if (!entry.load) return Promise.reject(new Error(`Universe "${entry.slug}" has no data yet.`));
    p = entry.load().then(buildUniverseIndex);
    p.catch(() => cache.delete(entry.slug));
    cache.set(entry.slug, p);
  }
  return p;
}

export function forgetUniverse(slug: string) {
  cache.delete(slug);
}

/** Suspends until the universe is loaded, then provides it to the tree. */
export function UniverseProvider({ entry, children }: { entry: UniverseCatalogEntry; children: ReactNode }) {
  const index = use(loadUniverse(entry));
  return <UniverseContext value={{ slug: entry.slug, index }}>{children}</UniverseContext>;
}

export function useUniverse(): UniverseContextValue {
  const ctx = use(UniverseContext);
  if (!ctx) throw new Error("useUniverse must be used inside a UniverseProvider");
  return ctx;
}
