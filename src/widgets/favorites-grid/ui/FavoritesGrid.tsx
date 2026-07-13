"use client";

import { SongCard } from "@/src/entities/song/ui/SongCard";
import { useFavoritesStore } from "@/src/features/favorites/model/store";
import { useTranslations } from "next-intl";

export const FavoritesGrid = () => {
  console.log("FavoritesGrid render");

  const favorites = useFavoritesStore((state) => state.favorites);
  const t = useTranslations("favorites");

  if (favorites.length === 0) {
    return <div className="text-center text-mauve-900 text-[20px] py-20">{t("empty")}</div>;
  }

  return (
    <div className="grid grid-cols-6 gap-5 py-20">
      {favorites.map((song) => (
        <SongCard key={song.id} song={song} queue={favorites} />
      ))}
    </div>
  );
};
