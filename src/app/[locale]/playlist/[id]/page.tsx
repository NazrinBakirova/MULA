"use client";

import { usePlayerStore } from "@/src/features/bottom-player/model/store";
import { usePlaylistStore } from "@/src/features/playlist/model/store";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { DndContext, closestCenter ,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { DragEndEvent } from "@dnd-kit/core";
import { SortableSongs } from "@/src/features/playlist";

export default function PlaylistDetailedPage() {
  const params = useParams();
  const t = useTranslations("playlist");
  const playlists = usePlaylistStore((state) => state.playlists);
  const playlist = playlists.find((p) => p.id === params.id);
  const setSong = usePlayerStore((state) => state.setSong);
  const reorderSongs = usePlaylistStore((state) => state.reorderSongs);
  const updateQueue = usePlayerStore((state) => state.updateQueue);
  const sensors = useSensors(
  useSensor(PointerSensor),
  useSensor(TouchSensor)
);
  if (!playlist) {
    return <div className="text-white p-10">{t("notFound")}</div>;
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = playlist.songs.findIndex((song) => song.id === active.id);

    const newIndex = playlist.songs.findIndex((song) => song.id === over.id);

    const newOrder = arrayMove(playlist.songs, oldIndex, newIndex);

    reorderSongs(playlist.id, newOrder);
    updateQueue(newOrder);
  };
return (
  <div className="pt-20 px-4 sm:px-6 lg:px-10 text-white">

    <div className="max-w-5xl mx-auto">

      <h1 className="text-2xl sm:text-3xl font-bold mb-6">
        {playlist.title}
      </h1>

      <button
        onClick={() => {
          if (playlist.songs.length === 0) return;

          setSong(playlist.songs[0], playlist.songs);
        }}
        className="
          w-full
          sm:w-auto
          bg-purple-600
          hover:bg-purple-700
          px-5
          py-3
          rounded-lg
          font-medium
        "
      >
        {t("playAll")}
      </button>

      <div className="mt-6">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={playlist.songs.map((song) => song.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="flex flex-col gap-3">
              {playlist.songs.map((song) => (
                <SortableSongs
                  key={song.id}
                  song={song}
                  playlistId={playlist.id}
                  queue={playlist.songs}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>

    </div>
  </div>
);
}
