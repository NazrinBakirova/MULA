"use client";

import { Play, Pause } from "lucide-react";
import { usePlayerStore } from "@/src/features/bottom-player";
import { Song } from "@/src/entities/song/model/types";

interface Props {
  song: Song;
  queue?: Song[];
}

export function PlayButton({ song, queue }: Props) {
  const { currentSong, isPlaying, play, pause, setSong } = usePlayerStore();

  return (
    <button
      className="cursor-pointer "
      onClick={() => {
        if (currentSong?.id === song.id) {
         if (isPlaying) {
            pause();
          } else {
            play();
          }
        } else {
          setSong(song, queue);
        }
      }}
    >
      {currentSong?.id === song.id && isPlaying ? <Pause /> : <Play />}
    </button>
  );
}
