

export interface Song {
    locale?: string;
    file: string;
    cover: string | Blob | undefined;
    id: string;
    title: string;
    artist: string;
    album: string;
    duration: number; // Duration in seconds
    releaseDate: string; // ISO date string
    genre: string;
}