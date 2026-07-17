"use client";

import { useAudio } from "@/src/features/bottom-player";
import { usePlayerStore } from "@/src/features/bottom-player";
import { FavoriteButton } from "@/src/features/favorites";
import { PlayButton } from "@/src/features/player";
import { formatTime } from "@/src/shared/lib/format-time";
import Image from "next/image";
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
    <div className="fixed bottom-0 left-0 z-50 w-full bg-linear-to-r from-[#300546] to-[#a54fd0] text-white shadow-[10px_4px_10px_#2c1d4b]">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 px-4 py-2 lg:px-8">
        {/* Song Info */}
        <div className="flex items-center gap-3 w-full lg:w-auto">
          <Image
            src={currentSong.cover}
            alt={currentSong.title}
            width={48}
            height={48}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded"
          />

          <div className="overflow-hidden">
            <h3 className="font-semibold truncate">{currentSong.title}</h3>

            <p className="text-sm text-gray-200 truncate">
              {currentSong.artist}
            </p>
          </div>
        </div>

        {/* Progress */}
        <div className="flex items-center w-full lg:w-auto gap-2">
          <span className="text-xs sm:text-sm">{formatTime(currentTime)}</span>

          <input
            type="range"
            min={0}
            max={duration}
            value={currentTime}
            className="flex-1 lg:w-96 h-1 cursor-pointer"
            onChange={(e) => {
              const time = Number(e.target.value);

              if (audioRef.current) {
                audioRef.current.currentTime = time;
              }
            }}
          />

          <span className="text-xs sm:text-sm">{formatTime(duration)}</span>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <button onClick={prev}>
            <StepBack className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <PlayButton song={currentSong} />

          <button onClick={next}>
            <StepForward className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <button onClick={toggleRepeat}>
            <Repeat className="w-5 h-5" color={repeat ? "#22c55e" : "white"} />
          </button>

          <button onClick={toggleShuffle}>
            <Shuffle
              className="w-5 h-5"
              color={shuffle ? "#22c55e" : "white"}
            />
          </button>

          <FavoriteButton song={currentSong} />
        </div>

        {/* Volume */}
        <div className="items-center gap-2 hidden sm:block sm:w-52 lg:w-auto">
          {volume === 0 ? (
            <VolumeOff className="w-5 h-5" />
          ) : (
            <Volume2 className="w-5 h-5" />
          )}

          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            className="flex-1"
            onChange={(e) => {
              const value = Number(e.target.value);

              setVolume(value);

              if (audioRef.current) {
                audioRef.current.volume = value;
              }
            }}
          />
        </div>
      </div>
    </div>
  );
};
