"use client"

import { Song } from "@/src/entities/song/model/types";
import { useFavoritesStore } from "@/src/features/favorites/model/store";
import { Heart } from "lucide-react";

type Props = {
    song: Song;
};

export const FavoriteButton = ({ song }: Props) => {
 const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

 const isFavorite = useFavoritesStore((state)=>
 state.isFavorite(song.id));

  return (
       <button
      onClick={() => toggleFavorite(song)}
      className="cursor-pointer"
    >
      <Heart
        fill={isFavorite ? "#ef4444" : "transparent"}
        color="#ef4444"
      />
    </button>
  )
}