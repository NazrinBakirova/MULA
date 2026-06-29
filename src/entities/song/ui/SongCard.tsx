"use client";

import { Song } from "../model/types";
import Link from "next/link";
import { PlayButton } from "@/src/features/player/ui/PlayButton";
import { FavoriteButton } from "@/src/features/favorites/ui/FavoriteButton";

type SongCardProps = {
  song: Song;
  queue?: Song[];
  isSearchOpen?: boolean;
};

export const SongCard = ({ song, queue, isSearchOpen }: SongCardProps) => {
  return (
    <div className="p-3">
      <div className={ isSearchOpen ? `flex items-center justify-between p-4 rounded-lg bg-[#2c1d4b] hover:bg-[#3a275f]` : `flex flex-wrap w-50 h-80   border border-[#2c1d4b] rounded-lg bg-linear-to-b from-[#2c1d4b] to-[#a54fd0]  shadow-md p-5` }>
        <div className={  `flex items-center gap-4 ${isSearchOpen ? `w-full` : `flex-col `}`}>
           <FavoriteButton song={song} />
          <Link href={`en/song/${song.id}`}>
            <img
              src={song.cover}
              alt={song.title}
              className={` object-cover ${isSearchOpen ? `w-14 h-14 rounded-lg ` : `rounded-2xl `}`}
            />
          </Link>
          <div className={ isSearchOpen ? `flex justify-between w-[90%] items-center` : `flex flex-col`}>
            <div>
              <h3 className={ isSearchOpen ? `font-semibold text-white` : `text-lg font-bold text-[#1d032a]`}>{song.title}</h3>
            <p className={ isSearchOpen ? `text-sm text-gray-300` : `text-sm text-[#271d2b]` }>{song.artist}</p>
            </div>
            
            <div className={ isSearchOpen ? ` text-white ` : `mt-1 flex items-center justify-center` }>
           
             <PlayButton song={song} queue ={queue} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
