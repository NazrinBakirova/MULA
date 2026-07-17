"use client";

import { Song } from "@/src/entities/song/model/types";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { usePlaylistStore } from "@/src/features/playlist";
import { Trash2 } from "lucide-react";
import { FavoriteButton } from "@/src/features/favorites";
import { PlayButton } from "@/src/features/player";
import { GripVertical } from "lucide-react";
import Image from "next/image";
type SortableSongsProps = {
  song: Song;
  playlistId: string;
  queue: Song[];
};

export const SortableSongs = ({
  song,
  playlistId,
  queue,
}: SortableSongsProps) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: song.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  const removeSongFromPlaylist = usePlaylistStore(
    (state) => state.removeSongFromPlaylist,
  );

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center justify-between bg-[#2c1d4b] rounded-lg p-3"
    >
      <div className="flex items-center gap-3">
        <div
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing "
      >
        <GripVertical />
      </div>
      <div className="flex items-center gap-3">
        <Image
          src={song.cover}
          alt={song.title}
          width={56}
          height={56}
          className="w-14 h-14 rounded-lg"
        />

        <div>
          <h3 className="font-semibold">{song.title}</h3>
          <p className="text-gray-300">{song.artist}</p>
        </div>
      </div>
      </div>
      

      <div className="flex items-center gap-3">
        <PlayButton song={song} queue={queue} />

        <FavoriteButton song={song} />

        <button
          onClick={() => removeSongFromPlaylist(playlistId, song.id)}
          className="text-red-400 hover:text-red-600"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </div>
  );
};
