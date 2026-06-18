"use client";

import { Play, Pause } from "lucide-react";
import { Song } from "../model/types";
import { usePlayerStore } from "@/src/features/player/model/store";

type SongRowProps = {
  song: Song;
  queue?: Song[];
};

export const SongRow = ({ song, queue }: SongRowProps) => {
  const {
    currentSong,
    isPlaying,
    setSong,
    play,
    pause,
  } = usePlayerStore();

  return (
    <div className="flex items-center justify-between p-4 rounded-lg bg-[#2c1d4b] hover:bg-[#3a275f]">
      <div className="flex items-center gap-4">
        <img
          src={song.cover}
          alt={song.title}
          className="w-14 h-14 rounded-lg object-cover"
        />

        <div>
          <h3 className="font-semibold text-white">
            {song.title}
          </h3>

          <p className="text-sm text-gray-300">
            {song.artist}
          </p>
        </div>
      </div>

      <button
        onClick={() => {
          if (currentSong?.id === song.id) {
            isPlaying ? pause() : play();
          } else {
            setSong(song, queue);
          }
        }}
      >
        {currentSong?.id === song.id && isPlaying ? (
          <Pause />
        ) : (
          <Play />
        )}
      </button>
    </div>
  );
};