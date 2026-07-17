import { Song } from "@/src/entities/song/model/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type FavoritesState = {
  favorites: Song[];
   isLoading: boolean;
  addFavorite: (song: Song) => void;
  removeFavorite: (id: string) => void;
  toggleFavorite: (song: Song) => void;
  isFavorite: (id: string) => boolean;
};

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (song) =>
        set((state) => ({
          favorites: [...state.favorites, song],
        })),
       isLoading: false,
      removeFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.filter(
            (song) => song.id !== id
          ),
        })),
        

      toggleFavorite: (song) => {
        const exists = get().favorites.some(
          (item) => item.id === song.id
        );

        if (exists) {
          get().removeFavorite(song.id);
        } else {
          get().addFavorite(song);
        }
      },

      isFavorite: (id) =>
        get().favorites.some((song) => song.id === id),
    }),
    {
      name: "favorites",
    }
  )
);