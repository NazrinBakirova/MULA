import songs from "@/public/songs.json";
import { PlayButton } from "@/src/features/player/ui/PlayButton";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";

interface SongPageProps {
  params: Promise<{
    locale: string;
    id: string;
  }>;
}

export default async function SongPage({ params }: SongPageProps) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("song");
  const song = songs.find((song) => String(song.id) === id);

  if (!song) {
    return <div>{t("notFound")}</div>;
  }

  return (
    <div className="pt-24 px-10 flex gap-3 items-center">
      <Image
        src={song.cover}
        alt={song.title}
        width={350}
        height={350}
        className="rounded-2xl"
      />
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold mt-4 text-[#1d032a] ">
          {song.title}
        </h1>

        <p className="text-[#271d2b]">
          {t("by")} {song.artist}
        </p>

        <p className="text-[#271d2b]">
          {t("album")} {song.album}
        </p>
        <div className="">
          <PlayButton song={song} />
        </div>
      </div>
    </div>
  );
}
