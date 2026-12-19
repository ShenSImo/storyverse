import { create } from "zustand";
import type { RelationshipType } from "../data/types";

export type GraphRelationshipType = Extract<RelationshipType, "ally" | "family" | "enemy" | "associated_with">;
export const GRAPH_RELATIONSHIP_TYPES: GraphRelationshipType[] = ["family", "ally", "enemy", "associated_with"];

export interface MapCamera {
  x: number;
  y: number;
  zoom: number;
}

interface ExplorerState {
  /** Slug of the universe the user is currently inside. */
  activeUniverse: string | null;
  setActiveUniverse: (slug: string | null) => void;

  relationshipFilters: Record<GraphRelationshipType, boolean>;
  toggleRelationshipFilter: (type: GraphRelationshipType) => void;
  resetRelationshipFilters: () => void;
  graphView: "graph" | "list";
  setGraphView: (v: "graph" | "list") => void;

  characterQuery: string;
  setCharacterQuery: (q: string) => void;
  characterFacet: string | null;
  setCharacterFacet: (f: string | null) => void;

  abilityQuery: string;
  setAbilityQuery: (q: string) => void;
  abilityFacet: string | null;
  setAbilityFacet: (f: string | null) => void;

  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;

  /** Map camera per universe so returning to the map restores the view. */
  cameras: Record<string, MapCamera>;
  setCamera: (slug: string, camera: MapCamera) => void;
}

const allFilters = (): Record<GraphRelationshipType, boolean> => ({
  family: true,
  ally: true,
  enemy: true,
  associated_with: true,
});

export const useExplorerStore = create<ExplorerState>((set) => ({
  activeUniverse: null,
  setActiveUniverse: (slug) => set({ activeUniverse: slug }),

  relationshipFilters: allFilters(),
  toggleRelationshipFilter: (type) =>
    set((s) => ({ relationshipFilters: { ...s.relationshipFilters, [type]: !s.relationshipFilters[type] } })),
  resetRelationshipFilters: () => set({ relationshipFilters: allFilters() }),
  graphView: "graph",
  setGraphView: (graphView) => set({ graphView }),

  characterQuery: "",
  setCharacterQuery: (characterQuery) => set({ characterQuery }),
  characterFacet: null,
  setCharacterFacet: (characterFacet) => set({ characterFacet }),

  abilityQuery: "",
  setAbilityQuery: (abilityQuery) => set({ abilityQuery }),
  abilityFacet: null,
  setAbilityFacet: (abilityFacet) => set({ abilityFacet }),

  searchOpen: false,
  setSearchOpen: (searchOpen) => set({ searchOpen }),

  cameras: {},
  setCamera: (slug, camera) => set((s) => ({ cameras: { ...s.cameras, [slug]: camera } })),
}));
