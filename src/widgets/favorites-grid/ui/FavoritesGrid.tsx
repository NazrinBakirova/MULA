"use client";

import { SongCard } from "@/src/entities/song";
import { useFavoritesStore } from "@/src/features/favorites";
import { useTranslations } from "next-intl";

export const FavoritesGrid = () => {

  const favorites = useFavoritesStore((state) => state.favorites);
  const t = useTranslations("favorites");
  if (favorites.length === 0) {
    return <div className="text-center text-mauve-900 text-[20px] py-20">{t("empty")}</div>;
  }

  return (
    <div className="flex flex-wrap gap-5 py-20">
      <div className=" flex flex-wrap justify-center gap-5 w-full">
      {favorites.map((song) => (
        <SongCard key={song.id} song={song} queue={favorites} />
      ))}
      </div>
    </div>
  );
};
