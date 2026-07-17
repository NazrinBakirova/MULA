"use client";

import { usePlaylistStore } from "@/src/features/playlist";
import { Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function PlaylistPage() {
  const [title, setTitle] = useState("");
  const locale = useLocale();
  const t = useTranslations("playlist");
  const removeSongFromPlaylist = usePlaylistStore(
    (state) => state.removeSongFromPlaylist,
  );
  const playlists = usePlaylistStore((state) => state.playlists);
  const createPlaylist = usePlaylistStore((state) => state.createPlaylist);
  const deletePlaylist = usePlaylistStore((state) => state.deletePlaylist);

  return (
    <div className="flex flex-col items-center pt-20 min-h-screen ">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder={t("namePlaceholder")}
        className="border border-gray-300 rounded-md px-4 py-2 mb-4"
      />
      <button
        onClick={() => {
          if (!title.trim()) return;

          createPlaylist(title);
          setTitle("");
        }}
        className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
      >
        {t("create")}
      </button>
      {playlists.length === 0 ? (
    <div className="py-16 text-center">
      <h2 className="text-2xl font-semibold text-[#1d032a]">
        {t("noPlaylists")}
      </h2>
    </div>
  ) : (
      <div className="mt-6 flex flex-col gap-3">
        
        {playlists.map((playlist) => (
          <div
            key={playlist.id}
            className="bg-[#2c1d4b] rounded-lg p-4 mb-5 text-white"
          >
            <div className="flex justify-between items-center pb-3.5">
              <Link href={`/${locale}/playlist/${playlist.id}`}>
                <h2 className="text-xl font-bold hover:underline cursor-pointer">
                  {playlist.title}
                </h2>
              </Link>

              <button
                onClick={() => deletePlaylist(playlist.id)}
                className="text-red-500"
              >
                {t("delete")}
              </button>
            </div>

            {playlist.songs.length === 0 ? (
              <p className="text-gray-400">{t("noSongs")}</p>
            ) : (
              <div className="flex flex-col gap-2">
                {playlist.songs.map((song) => (
                  <div key={song.id} className="flex items-center gap-3">
                    <Image
                      src={song.cover}
                      alt={song.title}
                      width={40}
                      height={40}
                      className="w-12 h-12 rounded"
                    />

                    <div>
                      <p>{song.title}</p>
                      <p className="text-sm text-gray-300">{song.artist}</p>
                    </div>
                    <button
                      onClick={() =>
                        removeSongFromPlaylist(playlist.id, song.id)
                      }
                      className="ml-auto text-red-500"
                    >
                        <Trash2 />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
  )}
    </div>
  );
}
