"use client";


import { useSearchStore } from "@/src/features/search";
import { getSongs } from "@/src/shared/api/get-songs";
import { useQuery } from "@tanstack/react-query";
import { SongsSkeleton } from "./SongsSkeleton";
import { useTranslations } from "next-intl";
import { SongCard } from "@/src/entities/song";

export const SongsGrid = () => {
  const query = useSearchStore((state) => state.query);
  const isSearchOpen = useSearchStore((state) => state.isSearchOpen);
  const {
    data: songs,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["songs"],
    queryFn: getSongs,
  });
  const t = useTranslations("common");
  if (isLoading) {
    return (
      <div>
        <SongsSkeleton />
      </div>
    );
  }
  if (error) {
    return <div>{t("error")}</div>;
  }

  const filteredSongs = songs?.filter((song) => {
    
    const search = query.toLowerCase();
    
    return (
      song.title.toLowerCase().includes(search) ||
      song.artist.toLowerCase().includes(search) ||
      song.album.toLowerCase().includes(search)
    );
      
  });
  if (filteredSongs?.length === 0) {
  return (
    <div className="py-20 text-center text-[#1d032a] text-xl">
      {t("noResults")}
    </div>
  );
}
  return (
    <div className="flex justify-center items-center  py-15 flex-col">
      <div
        className={
          isSearchOpen
            ? `sm:w-[75%] flex flex-col gap-2  w-full `
            : `w-full flex flex-wrap gap-4 justify-center items-center`
        }
      >
        {filteredSongs?.map((song) => (
          <SongCard
            key={song.id}
            song={song}
            queue={filteredSongs}
            isSearchOpen={isSearchOpen}
          />
        ))}
      </div>
    </div>
  );
};
