import { QueryProvider } from "@/src/shared/providers/query-provider";
import { PlayerProvider } from "@/src/features/bottom-player/player-provider";
import { BottomPlayer } from "@/src/widgets/player/ui/BottomPlayer";
import { Header } from "@/src/widgets/header";

import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <QueryProvider>
        <Header />

        <PlayerProvider>
          <main className="pt-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </main>
          <BottomPlayer />
        </PlayerProvider>
      </QueryProvider>
    </NextIntlClientProvider>
  );
}