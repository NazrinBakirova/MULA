import { Song } from "@/src/entities/song/model/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type Playlist = {
  id: string;
  title: string;
  songs: Song[];
};

type PlaylistState = {
  playlists: Playlist[];

  createPlaylist: (title: string) => void;
  addSongToPlaylist: (playlistId: string, song: Song) => void;
  deletePlaylist: (playlistId: string) => void;
  removeSongFromPlaylist: (
  playlistId: string,
  songId: string,
) => void;
reorderSongs: (playlistId: string, newOrder: Song[]) => void;

};

export const usePlaylistStore = create<PlaylistState>()(
  persist(
    (set) => ({
      playlists: [],

      createPlaylist: (title) =>
        set((state) => ({
          playlists: [...state.playlists, { id: Date.now().toString(), title, songs: [] }],
        })),
     addSongToPlaylist: (playlistId, song) =>
  set((state) => ({
    playlists: state.playlists.map((playlist) => {
      if (playlist.id !== playlistId) {
        return playlist;
      }

      const alreadyExists = playlist.songs.some(
        (item) => item.id === song.id
      );

      if (alreadyExists) {
        return playlist;
      }

      return {
        ...playlist,
        songs: [...playlist.songs, song],
      };
    }),
  })),
     deletePlaylist: (id) =>
  set((state) => ({
    playlists: state.playlists.filter(
      (playlist) => playlist.id !== id
    ),
  })),
    removeSongFromPlaylist: (playlistId, songId) =>
  set((state) => ({
    playlists: state.playlists.map((playlist) =>
      playlist.id === playlistId
        ? {
            ...playlist,
            songs: playlist.songs.filter(
              (song) => song.id !== songId
            ),
          }
        : playlist
    ),
  })),
reorderSongs: (playlistId, songs) =>
  set((state) => ({
    playlists: state.playlists.map((playlist) =>
      playlist.id === playlistId
        ? { ...playlist, songs }
        : playlist
    ),
  })),
    }),
   
    
    {
      name: "playlists",
    }
  )
);