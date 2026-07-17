"use client";

import { useEffect, useRef, useState } from "react";
import { usePlayerStore } from "./model/store";
import { AudioContext } from "./model/AudioContext";
export const PlayerProvider = ({ children }: { children: React.ReactNode }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioError = useState(false);
  const { currentSong, isPlaying, setCurrentTime, setDuration, repeat } =
    usePlayerStore();

  // смена трека
  useEffect(() => {
    if (!audioRef.current || !currentSong) return;

    audioRef.current.src = currentSong.file;
    audioRef.current.play();
  }, [currentSong]);

  // play / pause
  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);
  const next = usePlayerStore((state) => state.next);
  return (
    <AudioContext.Provider value={{ audioRef }}>
      {children}

      <audio
        ref={audioRef}
        onEnded={() => {
          if (repeat) {
            if (audioRef.current) {
              audioRef.current.currentTime = 0;
              audioRef.current.play();
            }
          } else {
            next();
          }
        }}
        onError={() => {
          audioError[1](true);
        }}
        onTimeUpdate={() => {
          if (!audioRef.current) return;

          setCurrentTime(audioRef.current.currentTime);
        }}
        onLoadedMetadata={() => {
          if (!audioRef.current) return;

          setDuration(audioRef.current.duration);
        }}
      />
    </AudioContext.Provider>
  );
};
