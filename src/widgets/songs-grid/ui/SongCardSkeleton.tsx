export const SongCardSkeleton = () => {
  return (
    <div className="animate-pulse rounded-2xl bg-[#2c1d4b] p-4 ">
      <div className="h-36 rounded-xl bg-[#4b356c] sm:h-44 md:h-48" />

      <div className="mt-4 h-5 w-3/4 rounded bg-[#4b356c]" />

      <div className="mt-2 h-4 w-1/2 rounded bg-[#4b356c]" />

      <div className="mt-4 flex gap-3">
        <div className="h-8 w-8 rounded-full bg-[#4b356c]" />
        <div className="h-8 w-8 rounded-full bg-[#4b356c]" />
        <div className="h-8 w-8 rounded-full bg-[#4b356c]" />
      </div>
    </div>
  );
};