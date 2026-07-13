"use client";
import { LanguageSwitcher } from "@/src/features/lang-switcher/ui/LanguageSwitcher";
import { useSearchStore } from "@/src/features/search/model/store";
import { House, LibraryBig, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";

export const Header = () => {
  const query = useSearchStore((state) => state.query);
  const setQuery = useSearchStore((state) => state.setQuery);
  const isSearchOpen = useSearchStore((state) => state.isSearchOpen);
  const toggleSearch = useSearchStore((state) => state.toggleSearch);
  const t = useTranslations("header");
  const locale = useLocale();
  return (
    <div className="fixed top-0 left-0 w-full z-50">
      <div className="bg-[#2c1d4b] fixed text-[#cfc9db] w-full h-15 flex justify-center items-center shadow-[0_0_30px_#2c1d4b] ">
        <div className="flex w-[89%] justify-between items-center">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <img src="/logo.png" alt="Logo" className="h-9 w-9 rounded-full" />
            MULA
          </h1>
          <div className="flex gap-5 text-purple-200">
            <Link href={`/${locale}/`}>
              <House size={27} />
            </Link>
            <button className="cursor-pointer" onClick={toggleSearch}>
              <Search size={27} />
            </button>
            <Link href={`/${locale}/playlist`}>
              <LibraryBig
                size={27}
                className="cursor-pointer hover:text-white transition"
              />
            </Link>
          </div>
          <Link href={`/${locale}/favorites`}>{t("favorites")}</Link>
          <LanguageSwitcher />
        </div>
      </div>
      {isSearchOpen && (
        <div className="py-5 ">
          <input
            type="text"
            value={query}
            placeholder={t("searchPlaceholder")}
            onChange={(e) => setQuery(e.target.value)}
            className="fixed text-white top-16 left-1/2 transform -translate-x-1/2 w-[50%] p-2 rounded-md border-2 border-[#351144] focus:outline-none bg-[#8c3caf9b]"
          />
        </div>
      )}
    </div>
  );
};
