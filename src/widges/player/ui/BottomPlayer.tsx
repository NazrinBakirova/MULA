"use client"

import { usePlayerStore } from "@/src/features/player/model/store";
import { Pause, Play, StepBack, StepForward } from "lucide-react";

export const BottomPlayer = () => {
  const {
  currentSong,
  isPlaying,
  next,
  prev,
  setSong,
  play,
  pause,
} = usePlayerStore();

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

      
        {/* Player controls (play/pause, next, previous) added here */}
                  <div className="mt-1 flex items-center justify-center gap-5">
             {/* Previous Song Button */}
              <button
               onClick={()=>{
                if (currentSong) {
                  prev();
                }
               }}
              >
                <StepBack />
              </button>
   
               {/* Play/Pause Button */}
              <button  className="flex items-center justify-center"
  onClick={ () => {
    if (currentSong) {
      isPlaying ? pause() : play();
    }
    }}
>           
    {isPlaying
      ?  <Pause />
      :   <Play />}
</button>
                {/* Next Song Button */}
  <button  onClick={next}
  >
                
                <StepForward />
              </button>
          </div>
      </div>

  );
};