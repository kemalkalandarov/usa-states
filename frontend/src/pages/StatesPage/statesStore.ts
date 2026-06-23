import { create } from "zustand";

interface HighlitedStatesStore {
  highlightedStateIds: Set<number>;
  toggleHighlightStateId: (id: number) => void;
}

export const useHighlightedStateIds = create<HighlitedStatesStore>(set => ({
  highlightedStateIds: new Set(),
  toggleHighlightStateId: id =>
    set(state => {
      const newState = new Set(state.highlightedStateIds);

      if (newState.has(id)) newState.delete(id);
      else newState.add(id);

      return { highlightedStateIds: newState };
    }),
}));

interface SelectedStateStore {
  selectedState: string | null;
  selectState: (newState: string) => void;
}

export const useSelectedState = create<SelectedStateStore>(set => ({
  selectedState: null,
  selectState: newState => set({ selectedState: newState }),
}));
