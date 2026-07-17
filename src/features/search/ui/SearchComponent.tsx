import { useTranslations } from "next-intl";
import { useSearchStore } from "@/src/features/search";
import { Search } from "lucide-react";
export const SearchComponent = () => {
     const query = useSearchStore((state) => state.query);
      const setQuery = useSearchStore((state) => state.setQuery);
      const isSearchOpen = useSearchStore((state) => state.isSearchOpen);
      const toggleSearch = useSearchStore((state) => state.toggleSearch);
      const t = useTranslations("header");
  return (
    <div className="flex items-center gap-2">
        <button onClick={toggleSearch}>
          <Search className="w-5 h-5 sm:w-7 sm:h-7 cursor-pointer" />
        </button>
          {isSearchOpen && (
    <div>
      <input
        type="text"
        value={query}
        placeholder={t("searchPlaceholder")}
        onChange={(e) => setQuery(e.target.value)}
        className="
          fixed
          top-16
          left-1/2
          -translate-x-1/2
          w-[90%]
          sm:w-[70%]
          md:w-[60%]
          lg:w-[50%]
          p-2
          rounded-md
          border-2
          border-[#351144]
          bg-[#8c3caf9b]
          text-white
          focus:outline-none
        "
      />
    </div>
  )}
    </div>
  )
}


