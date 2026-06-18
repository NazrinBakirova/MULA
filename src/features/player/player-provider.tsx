"use client"

import { useEffect, useRef } from "react"
import { usePlayerStore } from "./model/store"

export const PlayerProvider = ({ children }: { children: React.ReactNode }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const { currentSong, isPlaying } = usePlayerStore()

  // смена трека
  useEffect(() => {
    if (!audioRef.current || !currentSong) return

    audioRef.current.src = currentSong.file
    audioRef.current.play()
  }, [currentSong])

  // play / pause
  useEffect(() => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.play()
    } else {
      audioRef.current.pause()
    }
  }, [isPlaying])

  return (
    <>
      {children}

      {/* 🎧 ГЛОБАЛЬНЫЙ АУДИО */}
      <audio ref={audioRef} />
    </>
  )
}

