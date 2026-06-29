"use client";

import { SongCard } from "@/src/entities/song/ui/SongCard";
import { useFavoritesStore } from "@/src/features/favorites/model/store";

export const FavoritesGrid = () => {
  console.log("FavoritesGrid render");

  const favorites = useFavoritesStore((state) => state.favorites);

  if (favorites.length === 0) {
    return <div>No favorites</div>;
  }

  return (
    <div className="grid grid-cols-6 gap-5 py-20">
      {favorites.map((song) => (
        <SongCard
          key={song.id}
          song={song}
          queue={favorites}
        />
      ))}
    </div>
  );
};