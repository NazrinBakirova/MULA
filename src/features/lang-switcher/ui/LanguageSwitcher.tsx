"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const LanguageSwitcher = () => {
  const pathname = usePathname();

  const pathWithoutLocale = pathname.replace(/^\/(en|az)/, "");

  return (
    <div className="flex gap-2">
      <Link href={`/en${pathWithoutLocale}`}>
        EN
      </Link>

      <Link href={`/az${pathWithoutLocale}`}>
        AZ
      </Link>
    </div>
  );
};