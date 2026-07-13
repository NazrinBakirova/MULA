"use client";

import { useAudio } from "@/src/features/bottom-player/model/audio-context";
import { usePlayerStore } from "@/src/features/bottom-player/model/store";
import { FavoriteButton } from "@/src/features/favorites/ui/FavoriteButton";
import { PlayButton } from "@/src/features/player/ui/PlayButton";
import { formatTime } from "@/src/shared/lib/format-time";
import {
  Repeat,
  Shuffle,
  StepBack,
  StepForward,
  Volume2,
  VolumeOff,
} from "lucide-react";

export const BottomPlayer = () => {
  const {
    currentSong,
    next,
    prev,
    currentTime,
    duration,
    repeat,
    toggleRepeat,
    shuffle,
    toggleShuffle,
  } = usePlayerStore();
  const { volume, setVolume } = usePlayerStore();
  const { audioRef } = useAudio();
  if (!currentSong) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 w-full h-20 bg-linear-to-r from-[#300546] to-[#a54fd0] text-white flex items-center justify-between px-9  shadow-[10px_4px_10px_#2c1d4b] z-50">
      <div className="ml-4 flex items-center gap-3 ">
        <img
          src={currentSong.cover}
          alt={currentSong.title}
          className="w-14 h-14 rounded"
        />
        <div>
          <h3>{currentSong.title}</h3>
          <p>{currentSong.artist}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span>{formatTime(currentTime)}</span>
        <input
          type="range"
          min={0}
          max={duration}
          value={currentTime}
          className="mx-2 w-96 h-1 bg-gray-300 rounded-lg appearance-none cursor-pointer"
          onChange={(e) => {
            const time = Number(e.target.value);
            if (audioRef.current) {
              audioRef.current.currentTime = time;
            }
          }}
        />

        <span>{formatTime(duration)}</span>
      </div>
      {/* Player controls (play/pause, next, previous) added here */}
      <div className="mt-1 flex items-center justify-center gap-5">
        {/* Previous Song Button */}
        <button
          onClick={() => {
            if (currentSong) {
              prev();
            }
          }}
        >
          <StepBack />
        </button>

        {/* Play/Pause Button */}
        <PlayButton song={currentSong} />

        {/* Next Song Button */}
        <button onClick={next}>
          <StepForward />
        </button>
      </div>
      <div className="flex items-center gap-2">
        {volume === 0 ? <VolumeOff /> : <Volume2 />}

        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => {
            const value = Number(e.target.value);
            setVolume(value);

            if (audioRef.current) {
              audioRef.current.volume = value;
            }
          }}
        />
      </div>
      <button onClick={toggleRepeat}>
        <Repeat color={repeat ? "#22c55e" : "white"} />
      </button>
      <button onClick={toggleShuffle}>
        <Shuffle color={shuffle ? "#22c55e" : "white"} />
      </button>
      <FavoriteButton song={currentSong} />
    </div>
  );
};
