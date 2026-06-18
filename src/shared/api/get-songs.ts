
import { Song } from "@/src/entities/song/model/types";

export const getSongs = async():Promise<Song[]>=>{
    const response = await fetch("/songs.json");

    if (!response.ok) {
        throw new Error("Failed to fetch songs");
    }

    return response.json();
}