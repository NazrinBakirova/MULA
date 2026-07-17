import { create } from "zustand";

type SearchStore = {
  query: string;
  isSearchOpen: boolean;
  setQuery: (query: string) => void;
  toggleSearch: () => void;
};

export const useSearchStore = create<SearchStore>((set) => ({
  query: "",
  isSearchOpen: false,
  setQuery: (query: string) => set({ query }),
    toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
}));

