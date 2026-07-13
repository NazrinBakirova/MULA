"use client";

import { Song } from "../model/types";
import Link from "next/link";
import { PlayButton } from "@/src/features/player/ui/PlayButton";
import { FavoriteButton } from "@/src/features/favorites/ui/FavoriteButton";
import { CircleArrowDown, Plus } from "lucide-react";
import { usePlaylistStore } from "@/src/features/playlist/model/store";
import { useState } from "react";
import { useLocale } from "next-intl";

type SongCardProps = {
  song: Song;
  queue?: Song[];
  isSearchOpen?: boolean;
};

export const SongCard = ({ song, queue, isSearchOpen }: SongCardProps) => {
  const playlists = usePlaylistStore((state) => state.playlists);
  const addSongToPlaylist = usePlaylistStore(
    (state) => state.addSongToPlaylist,
  );
  const [open, setOpen] = useState(false);
 const locale = useLocale(); 
  return (
    <div className="p-3">
      <div
        className={
          isSearchOpen
            ? `flex items-center justify-between p-4 rounded-lg bg-[#2c1d4b] hover:bg-[#3a275f]`
            : `flex flex-wrap w-50 h-full  border border-[#2c1d4b] rounded-lg bg-linear-to-b from-[#2c1d4b] to-[#a54fd0]  shadow-md p-4`
        }
      >
        <div
          className={`flex items-center gap-4 ${isSearchOpen ? `w-full` : `flex-col `}`}
        >
          <div
            className={
              isSearchOpen ? "flex gap-2 relative" : "flex gap-5 relative"
            }
          >
            <button
              className="bg-purple-600 text-white px-2 py-1 rounded-md hover:bg-purple-700 cursor-pointer"
              onClick={() => {
                setOpen(!open);
              }}
            >
              <Plus size={18} />
            </button>
            <button
  onClick={() => {
    const link = document.createElement("a");
    link.href = song.file;
    link.download = `${song.title}.mp3`;
    link.click();
  }}
  className="bg-purple-600 hover:bg-purple-700 rounded-lg px-2 py-2"
>
  <CircleArrowDown />
</button>
            <FavoriteButton song={song} />
            {open && (
              <div className="absolute top-10 left-0 bg-[#2c1d4b] rounded-lg shadow-lg p-2 z-50 min-w-40">
                {playlists.length === 0 ? (
                  <p className="text-gray-300 text-sm p-2">No playlists</p>
                ) : (
                  playlists.map((playlist) => (
                    <button
                      key={playlist.id}
                      onClick={() => {
                        addSongToPlaylist(playlist.id, song);
                        setOpen(false);
                      }}
                      className="block w-full text-left p-2 rounded hover:bg-[#3a275f] text-white"
                    >
                      {playlist.title}
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <Link href={`/${locale}/song/${song.id}`}>
            <img
              src={song.cover}
              alt={song.title}
              className={` object-cover ${isSearchOpen ? `w-14 h-14 rounded-lg ` : `rounded-2xl `}`}
            />
          </Link>
          <div
            className={
              isSearchOpen
                ? `flex justify-between w-[90%] items-center`
                : `flex flex-col`
            }
          >
            <div>
              <h3
                className={
                  isSearchOpen
                    ? `font-semibold text-white`
                    : `text-lg font-bold text-[#1d032a]`
                }
              >
                {song.title}
              </h3>
              <p
                className={
                  isSearchOpen
                    ? `text-sm text-gray-300`
                    : `text-sm text-[#271d2b]`
                }
              >
                {song.artist}
              </p>
            </div>

            <div
              className={
                isSearchOpen
                  ? ` text-white `
                  : `mt-1 flex items-center justify-center`
              }
            >
              <PlayButton song={song} queue={queue} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
