"use client"

import { Pause, Play, StepBack, StepForward } from "lucide-react";
import { Song } from "../model/types"
import { usePlayerStore } from "@/src/features/player/model/store";

type SongCardProps = {
  song: Song
  queue?: Song[]
}

export const SongCard = ({song, queue}: SongCardProps) => {
  const {
  currentSong,
  isPlaying,
  next,
  prev,
  setSong,
  play,
  pause,
} = usePlayerStore();
  return (
    <div className="p-5">
      <div className=" flex flex-wrap w-50 h-70   border border-[#2c1d4b] rounded-lg bg-linear-to-b from-[#2c1d4b] to-[#a54fd0]  shadow-md p-5">
          <div className="flex items-center gap-4 flex-col">
            <img src={song.cover} alt={song.title} className=" object-cover rounded-2xl" />
          <div className="flex flex-col">
             <h3 className="text-lg font-bold text-[#1d032a]">{song.title}</h3>
             
          <p className="text-sm text-[#271d2b]">{song.artist}</p>
          <div className="mt-1 flex items-center justify-center">
  
   
               {/* Play/Pause Button */}
              <button  className="flex items-center justify-center"
  onClick={() => {
    if (currentSong?.id === song.id) {
      isPlaying ? pause() : play();
    } else {
      setSong(song, queue);
    }
  }}
>
    {currentSong?.id === song.id && isPlaying
      ?  <Pause />
      :   <Play />}

</button>

          </div>
         
          </div>
         
        </div>
        </div>
    </div>
  )
}

