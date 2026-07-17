"use client";
import { LanguageSwitcher } from "@/src/features/lang-switcher";
import { usePathname } from "next/navigation";

import { Heart, House, LibraryBig} from "lucide-react";
import { useLocale} from "next-intl";
import Link from "next/link";
import { SearchComponent } from "@/src/features/search";
import Image from "next/image";
export const Header = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const isSongsPage = pathname === `/${locale}`;
  return (
   <div className="fixed top-0 left-0 w-full z-50">
  <div className="bg-[#2c1d4b] text-[#cfc9db] w-full h-16 flex justify-center items-center shadow-[0_0_30px_#2c1d4b]">
    <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">

      <h1 className="flex items-center gap-2 text-lg sm:text-xl lg:text-2xl font-bold">
        <Image
          src="/logo.png"
          alt="Logo"
          width={32}
          height={32}
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full"
        />
        <span>MULA</span>
      </h1>

      <div className="flex items-center gap-3 sm:gap-5 text-purple-200">
        <Link href={`/${locale}`}>
          <House className="w-5 h-5 sm:w-7 sm:h-7" />
        </Link>

        

        <Link href={`/${locale}/playlist`}>
          <LibraryBig className="w-5 h-5 sm:w-7 sm:h-7 hover:text-white transition" />
        </Link>
          
         {isSongsPage && (isSongsPage && (
          <SearchComponent />
         ))}
      </div>

      <Link
        href={`/${locale}/favorites`}
        className="w-5 h-5 sm:w-7 sm:h-7 text-sm lg:text-base hover:text-white"
      >
         <Heart />
      </Link>

      <LanguageSwitcher />
    </div>
  </div>
</div>
  );
};
