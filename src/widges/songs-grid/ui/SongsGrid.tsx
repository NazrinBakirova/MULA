"use client"

import { SongCard } from "@/src/entities/song/ui/SongCard";
import { SongRow } from "@/src/entities/song/ui/SongRow";
import { useSearchStore } from "@/src/features/search/model/store";
import { getSongs } from "@/src/shared/api/get-songs";
import { useQuery } from "@tanstack/react-query";

export const SongsGrid = () => {
 const query = useSearchStore((state) => state.query);
 const isSearchOpen = useSearchStore((state) => state.isSearchOpen);
  const { data: songs, isLoading, error } = useQuery({
    queryKey: ["songs"],
    queryFn: getSongs,
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>Error</div>;
  }
  
  const filteredSongs = songs?.filter((song)=>{
    const search = query.toLowerCase();

    return (
       song.title.toLowerCase().includes(search) ||
    song.artist.toLowerCase().includes(search) ||
    song.album.toLowerCase().includes(search)
    )
   

  })

  
  return (
    <div className="  flex justify-center items-center  py-20">
      
     {isSearchOpen ? (
      <div className="w-[75%] flex flex-col gap-2">
       {filteredSongs?.map((song)=>(
         console.log("song:", song),
        <SongRow
        key={song.id}
        song={song}
        queue={filteredSongs}
      />
       ))}
      </div>
       ): (
        <div className="w-full grid grid-cols-6 gap-4 ">
         {filteredSongs?.map((song)=>(
         
        <SongCard
        key={song.id} song={song} queue={filteredSongs} />
       ))}
        </div>
       )
     
    }
     
    </div>
  )
}


