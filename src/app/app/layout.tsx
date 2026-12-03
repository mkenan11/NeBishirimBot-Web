import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { AppNav } from "@/components/app/AppNav";
import { TelegramIcon } from "@/components/icons";
import { Logo, logoHover } from "@/components/Logo";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { default: "Web app", template: `%s — ${site.name}` },
  robots: { index: false, follow: true },
};

export default function AppLayout({ children }: LayoutProps<"/app">) {
  return (
    // Landing ilə app arasında keçid yumşaq crossfade olur (səhifə dəyişəndə də).
    <ViewTransition>
      {/* Header konteyneri landing header-i ilə eynidir (max-w-6xl, h-16): keçiddə loqo yerindən tullanmır. */}
      <header className="sticky top-0 z-40 border-b border-forest-900/8 bg-cream/95 backdrop-blur-sm [view-transition-name:site-header]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="group flex shrink-0 items-center gap-2.5 font-semibold text-forest-900">
            <Logo size={34} preload className={`${logoHover} [view-transition-name:site-logo]`} />
            <span className="text-[17px] tracking-tight">{site.name}</span>
          </Link>
          <AppNav variant="top" />
          <a
            href={site.links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-forest-800 transition-colors hover:bg-forest-800 hover:text-cream"
          >
            <TelegramIcon className="size-4" />
            <span className="hidden sm:inline">Telegram-da aç</span>
            <span className="sm:hidden">Telegram</span>
          </a>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="mx-auto outline-none w-full max-w-6xl flex-1 px-4 pt-6 pb-28 sm:px-6 md:pb-16">
        {children}
      </main>
      <AppNav variant="bottom" />
    </ViewTransition>
  );
}
