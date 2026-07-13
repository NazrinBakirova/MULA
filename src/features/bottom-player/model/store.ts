import { Song } from "@/src/entities/song/model/types";
import { create } from "zustand";


type PlayerState = {
    currentSong: Song | null;
    isPlaying: boolean;

    queue: Song[];
    currentIndex: number
    currentTime: number;
    duration: number;
    
    volume: number;
    repeat: boolean;
    shuffle: boolean;
    toggleRepeat: () => void;
    toggleShuffle: () => void;
    setCurrentTime: (time: number) => void;
    setDuration: (duration: number) => void;

    setSong: (song: Song, queue?: Song[]) => void
    play: () => void;
    pause: () => void;

    next: () => void;
    prev: () => void;

    setVolume: (volume: number) => void;
    updateQueue: (queue: Song[]) => void;
}


export const usePlayerStore = create<PlayerState>((set,get) => ({
   
    currentSong: null,
    isPlaying: false,

    queue: [],
    currentIndex: 0,
    currentTime: 0,
    duration: 0,
    volume: 1,
    repeat: false,
    shuffle: false,
    toggleRepeat: () => set((state) => ({ repeat: !state.repeat })),
    toggleShuffle: () => set((state) => ({ shuffle: !state.shuffle })),
    setCurrentTime: (time) => set({ currentTime: time }),
    setDuration: (duration) => set({ duration }),
    setSong: (song,queue = []) => 
        set({
            currentSong: song,
            queue: queue.length ? queue : [song],
            currentIndex: queue.length ? queue.findIndex(s => s.id === song.id) : 0,
            isPlaying : true,
        }),
      setVolume: (volume) => set({ volume }),
     
        play: () => set({ isPlaying: true }),
        pause: () => set({ isPlaying: false }),
        next: () =>  {
  const { queue, currentIndex, shuffle } = get();
    if (queue.length === 0) return;
    if (shuffle) {
    const randomIndex = Math.floor(Math.random() * queue.length);

    set({
      currentSong: queue[randomIndex],
      currentIndex: randomIndex,
      isPlaying: true,
    });

    return;
  }
    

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
            },
      updateQueue: (queue) =>
  set((state) => ({
    queue,
    currentIndex: queue.findIndex(
      (song) => song.id === state.currentSong?.id
    ),
  }))

})); 