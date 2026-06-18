import { Song } from "@/src/entities/song/model/types";
import { create } from "zustand";


type PlayerState = {
    currentSong: Song | null;
    isPlaying: boolean;

    queue: Song[];
    currentIndex: number

    setSong: (song: Song, queue?: Song[]) => void
    play: () => void;
    pause: () => void;

    next: () => void;
    prev: () => void;
}

export const usePlayerStore = create<PlayerState>((set,get) => ({
    currentSong: null,
    isPlaying: false,

    queue: [],
    currentIndex: 0,

    setSong: (song,queue = []) => 
        set({
            currentSong: song,
            queue: queue.length ? queue : [song],
            currentIndex: queue.length ? queue.findIndex(s => s.id === song.id) : 0,
            isPlaying : true,
        }),

        play: () => set({ isPlaying: true }),
        pause: () => set({ isPlaying: false }),
        next: () =>  {
  const { queue, currentIndex } = get();

  const nextIndex =
    currentIndex === queue.length - 1
      ? 0
      : currentIndex + 1;

  set({
    currentSong: queue[nextIndex],
    currentIndex: nextIndex,
    isPlaying: true,
  });
},


        prev: () => {
            const { queue, currentIndex } = get();
             
            const prevIndex = 
            currentIndex === 0
            ? queue.length - 1
            : currentIndex - 1;

           

                set({
                    currentSong: queue[prevIndex],
                    currentIndex: prevIndex,
                    isPlaying: true,
                });
            }   

})); 