"use client";

import { Song } from "../model/types";
import Link from "next/link";

import { CircleArrowDown, Plus } from "lucide-react";
import { usePlaylistStore } from "@/src/features/playlist/model/store";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { FavoriteButton } from "@/src/features/favorites";
import { PlayButton } from "@/src/features/player";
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
   const t = useTranslations("Playlists");
  const [open, setOpen] = useState(false);
 const locale = useLocale(); 
  return (
<div className="p-2 ">
  <div
    className={
      isSearchOpen
        ? "flex flex-row items-center gap-4 bg-[#2c1d4b] hover:bg-[#3a275f] rounded-xl p-4 transition"
        : "flex flex-col items-center border border-[#2c1d4b] rounded-xl bg-linear-to-b from-[#2c1d4b] to-[#a54fd0] shadow-md p-4 h-full transition"
    }
  >
    {/* Buttons */}
    <div
      className={`flex gap-2 ${
        isSearchOpen
          ? "order-1"
          : "mb-3"
      }`}
    >
      <div className={`flex ${
        isSearchOpen
          ? " gap-2 flex-col sm:flex-row items-center "
          : " gap-3"
      }`}>
      <button
        className="bg-purple-600 hover:bg-purple-700 rounded-lg p-2"
        onClick={() => setOpen(!open)}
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
        className="bg-purple-600 hover:bg-purple-700 rounded-lg p-2"
      >
        <CircleArrowDown size={18} />
      </button>

      <FavoriteButton song={song} />
  </div>
      {open && (
        <div className="absolute mt-12 bg-[#2c1d4b] rounded-lg shadow-lg p-2 z-50 min-w-40">
          {playlists.length === 0 ? (
            <p className="text-gray-300 text-sm p-2">
              {t("noPlaylists")}
            </p>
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

    {/* Cover */}
    <Link
      href={`/${locale}/song/${song.id}`}
      className={
        isSearchOpen
          ? "order-2 shrink-0"
          : ""
      }
    >
      <Image
        src={song.cover}
        alt={song.title}
        width={isSearchOpen ? 64 : 176}
        height={isSearchOpen ? 64 : 176}
        className={`object-cover ${
          isSearchOpen
            ? " w-15 h-15 sm:w-16 sm:h-16 rounded-xl"
            : "w-44 h-44 rounded-2xl"
        }`}
      />
    </Link>

    {/* Song info */}
    <div
      className={`flex flex-col ${
        isSearchOpen
          ? "order-3 flex-1 items-start text-left"
          : "items-center text-center mt-3"
      }`}
    >
      <h3
        className={`font-bold ${
          isSearchOpen
            ? "text-white text-lg sm:text-base "
            : "text-[#1d032a] text-xl"
        }`}
      >
        {song.title}
      </h3>

      <p
        className={`${
          isSearchOpen
            ? "text-gray-300 text-sm"
            : "text-[#271d2b]"
        }`}
      >
        {song.artist}
      </p>
    </div>

    {/* Play */}
    <div
      className={` text-white ${
        isSearchOpen
          ? "order-4 sm:ml-auto"
          : "mt-4"
      }`}
    >
      <PlayButton song={song} queue={queue} />
    </div>
  </div>
</div>
  );
};
