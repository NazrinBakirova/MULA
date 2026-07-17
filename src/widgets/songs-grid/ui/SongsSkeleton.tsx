import { SongCardSkeleton } from "./SongCardSkeleton";

export const SongsSkeleton = () => {

  return (
    <div className="flex justify-center py-20 w-full">
      <div className="grid w-full max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 ">
        {Array.from({ length: 8 }).map((_, index) => (
          <SongCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
};