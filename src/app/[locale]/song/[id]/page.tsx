import songs from "@/public/songs.json";
import { PlayButton } from "@/src/features/player";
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
    <div className="pt-24 px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-center md:items-start gap-6">

  <Image
    src={song.cover}
    alt={song.title}
    width={350}
    height={350}
    className="rounded-2xl w-56 sm:w-72 md:w-87.5 h-auto"
  />

  <div className="flex flex-col gap-3 text-center md:text-left">
    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1d032a]">
      {song.title}
    </h1>

    <p className="text-sm sm:text-base text-[#271d2b]">
      {t("by")} {song.artist}
    </p>

    <p className="text-sm sm:text-base text-[#271d2b]">
      {t("album")} {song.album}
    </p>

    <div className="mt-2 flex justify-center md:justify-start">
      <PlayButton song={song} />
    </div>
  </div>

</div>
  );
}
